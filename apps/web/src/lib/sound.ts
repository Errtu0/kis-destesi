"use client";

class WinterSoundEngine {
  private ctx: AudioContext | null = null;
  private sfxEnabled: boolean = true;
  private ambientPlaying: boolean = false;
  private ambientGeneration: number = 0;

  // Active ambient graph references for clean fade-out and teardown
  private ambientMasterGain: GainNode | null = null;
  private ambientNodes: AudioNode[] = [];
  private ambientSources: AudioScheduledSourceNode[] = [];
  private crackleTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private fadeOutTimeoutId: ReturnType<typeof setTimeout> | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getSfxContext(): AudioContext | null {
    if (!this.sfxEnabled) return null;
    return this.ensureContext();
  }

  public setEnabled(val: boolean) {
    this.sfxEnabled = val;
  }

  public isEnabled(): boolean {
    return this.sfxEnabled;
  }

  public isAmbientPlaying(): boolean {
    return this.ambientPlaying;
  }

  /** Generate seamless Paul Kellet pink noise buffer */
  private createPinkNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const output = buffer.getChannelData(0);

    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0;

    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }

    // Cross-fade tail (~2000 samples) for click-free seamless looping
    const fadeSamples = Math.min(2048, Math.floor(length * 0.05));
    for (let i = 0; i < fadeSamples; i++) {
      const alpha = i / fadeSamples;
      const tailIdx = length - fadeSamples + i;
      output[tailIdx] =
        (output[tailIdx] ?? 0) * (1 - alpha) + (output[i] ?? 0) * alpha;
    }

    return buffer;
  }

  /** Generate warm brownian noise buffer for hearth rumble */
  private createBrownNoiseBuffer(
    ctx: AudioContext,
    seconds: number
  ): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const output = buffer.getChannelData(0);

    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i] ?? 0;
      output[i] = (output[i] ?? 0) * 3.2;
    }

    const fadeSamples = Math.min(2048, Math.floor(length * 0.05));
    for (let i = 0; i < fadeSamples; i++) {
      const alpha = i / fadeSamples;
      const tailIdx = length - fadeSamples + i;
      output[tailIdx] =
        (output[tailIdx] ?? 0) * (1 - alpha) + (output[i] ?? 0) * alpha;
    }

    return buffer;
  }

  /** Trigger a single natural wood pop / ember crackle impulse */
  private triggerWoodCrackle(
    ctx: AudioContext,
    destination: AudioNode,
    isDeepPop: boolean = false
  ) {
    const now = ctx.currentTime;
    const duration = isDeepPop
      ? 0.028 + Math.random() * 0.025
      : 0.008 + Math.random() * 0.022;

    const frameCount = Math.max(32, Math.floor(ctx.sampleRate * duration));
    const burstBuffer = ctx.createBuffer(1, frameCount, ctx.sampleRate);
    const data = burstBuffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / frameCount);
    }

    const src = ctx.createBufferSource();
    src.buffer = burstBuffer;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    const centerFreq = isDeepPop
      ? 380 + Math.random() * 420
      : 1250 + Math.random() * 3400;
    bandpass.frequency.setValueAtTime(centerFreq, now);
    bandpass.Q.setValueAtTime(
      isDeepPop ? 3.2 + Math.random() * 2 : 2.4 + Math.random() * 4.5,
      now
    );

    const env = ctx.createGain();
    const peakGain = isDeepPop
      ? 0.16 + Math.random() * 0.14
      : 0.08 + Math.random() * 0.22;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.0018);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(bandpass);
    bandpass.connect(env);
    env.connect(destination);

    src.start(now);
    src.stop(now + duration + 0.004);
  }

  /** Start or stop the procedural Cozy Fireplace + Winter Wind ambient soundscape */
  public setAmbientEnabled(enable: boolean) {
    if (enable === this.ambientPlaying) return;

    if (enable) {
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
  }

  private startAmbient() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Tear down any lingering fade-out graph cleanly before starting fresh
    this.teardownGraphImmediate();

    this.ambientPlaying = true;
    const gen = ++this.ambientGeneration;
    const now = ctx.currentTime;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    // Smooth 0.6s linear fade-in to warm, conversational background level
    masterGain.gain.linearRampToValueAtTime(0.42, now + 0.6);
    masterGain.connect(ctx.destination);
    this.ambientMasterGain = masterGain;

    // =========================================================================
    // LAYER 1: Crackling Fireplace (Warm Hearth Rumble + Random Wood Snaps)
    // =========================================================================
    const brownBuffer = this.createBrownNoiseBuffer(ctx, 4.5);
    const hearthSource = ctx.createBufferSource();
    hearthSource.buffer = brownBuffer;
    hearthSource.loop = true;

    const hearthLowpass = ctx.createBiquadFilter();
    hearthLowpass.type = "lowpass";
    hearthLowpass.frequency.setValueAtTime(165, now);

    // Subtle ember flicker LFO on hearth cutoff
    const flickerLfo = ctx.createOscillator();
    flickerLfo.type = "sine";
    flickerLfo.frequency.setValueAtTime(0.32, now);
    const flickerDepth = ctx.createGain();
    flickerDepth.gain.setValueAtTime(38, now);
    flickerLfo.connect(flickerDepth);
    flickerDepth.connect(hearthLowpass.frequency);

    const hearthGain = ctx.createGain();
    hearthGain.gain.setValueAtTime(0.28, now);

    hearthSource.connect(hearthLowpass);
    hearthLowpass.connect(hearthGain);
    hearthGain.connect(masterGain);

    hearthSource.start(now);
    flickerLfo.start(now);

    // =========================================================================
    // LAYER 2: Soft Winter Wind (LFO-Modulated Bandpass Pink Noise 200Hz–550Hz)
    // =========================================================================
    const pinkBuffer = this.createPinkNoiseBuffer(ctx, 5.5);
    const windSource = ctx.createBufferSource();
    windSource.buffer = pinkBuffer;
    windSource.loop = true;

    const windBandpass = ctx.createBiquadFilter();
    windBandpass.type = "bandpass";
    windBandpass.frequency.setValueAtTime(375, now); // Midpoint of 200Hz–550Hz
    windBandpass.Q.setValueAtTime(3.1, now);

    // Slow snowy breeze sweep LFO (200Hz <-> 550Hz)
    const windFreqLfo = ctx.createOscillator();
    windFreqLfo.type = "sine";
    windFreqLfo.frequency.setValueAtTime(0.11, now);
    const windFreqDepth = ctx.createGain();
    windFreqDepth.gain.setValueAtTime(175, now); // 375 ± 175 = 200Hz..550Hz
    windFreqLfo.connect(windFreqDepth);
    windFreqDepth.connect(windBandpass.frequency);

    // Gentle breeze volume swell LFO
    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.15, now);
    const windAmpLfo = ctx.createOscillator();
    windAmpLfo.type = "sine";
    windAmpLfo.frequency.setValueAtTime(0.075, now);
    const windAmpDepth = ctx.createGain();
    windAmpDepth.gain.setValueAtTime(0.055, now);
    windAmpLfo.connect(windAmpDepth);
    windAmpDepth.connect(windGain.gain);

    windSource.connect(windBandpass);
    windBandpass.connect(windGain);
    windGain.connect(masterGain);

    windSource.start(now);
    windFreqLfo.start(now);
    windAmpLfo.start(now);

    this.ambientSources.push(
      hearthSource,
      flickerLfo,
      windSource,
      windFreqLfo,
      windAmpLfo
    );
    this.ambientNodes.push(
      masterGain,
      hearthLowpass,
      flickerDepth,
      hearthGain,
      windBandpass,
      windFreqDepth,
      windGain,
      windAmpDepth
    );

    // =========================================================================
    // LAYER 3: Organic Fireplace Crackle Scheduler
    // =========================================================================
    const scheduleNextCrackle = () => {
      if (!this.ambientPlaying || this.ambientGeneration !== gen) return;

      const isDeep = Math.random() < 0.22;
      this.triggerWoodCrackle(ctx, masterGain, isDeep);

      // Occasionally emit a natural double/triple micro-crackle cluster
      if (Math.random() < 0.34) {
        setTimeout(() => {
          if (this.ambientPlaying && this.ambientGeneration === gen) {
            this.triggerWoodCrackle(ctx, masterGain, false);
          }
        }, 22 + Math.random() * 45);
      }

      const nextDelayMs = 65 + Math.random() * 260;
      this.crackleTimeoutId = setTimeout(scheduleNextCrackle, nextDelayMs);
    };

    scheduleNextCrackle();
  }

  /** Smooth 0.6s fade-out then disconnect all ambient nodes */
  public stopAmbient() {
    if (!this.ambientPlaying) return;
    this.ambientPlaying = false;
    const gen = ++this.ambientGeneration;

    if (this.crackleTimeoutId) {
      clearTimeout(this.crackleTimeoutId);
      this.crackleTimeoutId = null;
    }

    const ctx = this.ctx;
    const masterGain = this.ambientMasterGain;

    if (!ctx || !masterGain) {
      this.teardownGraphImmediate();
      return;
    }

    const now = ctx.currentTime;
    try {
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(
        Math.max(0.0001, masterGain.gain.value),
        now
      );
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.6);
    } catch {
      // Fallback immediate teardown
      this.teardownGraphImmediate();
      return;
    }

    this.fadeOutTimeoutId = setTimeout(() => {
      if (this.ambientGeneration === gen && !this.ambientPlaying) {
        this.teardownGraphImmediate();
      }
    }, 640);
  }

  /** Immediate cleanup on React unmount */
  public stopAmbientImmediate() {
    this.ambientPlaying = false;
    this.ambientGeneration++;
    this.teardownGraphImmediate();
  }

  private teardownGraphImmediate() {
    if (this.crackleTimeoutId) {
      clearTimeout(this.crackleTimeoutId);
      this.crackleTimeoutId = null;
    }
    if (this.fadeOutTimeoutId) {
      clearTimeout(this.fadeOutTimeoutId);
      this.fadeOutTimeoutId = null;
    }
    for (const src of this.ambientSources) {
      try {
        src.stop();
      } catch {
        // Ignore already stopped sources
      }
      try {
        src.disconnect();
      } catch {}
    }
    for (const node of this.ambientNodes) {
      try {
        node.disconnect();
      } catch {}
    }
    this.ambientSources = [];
    this.ambientNodes = [];
    this.ambientMasterGain = null;
  }

  /** Crisp tactile button press click */
  public playClick() {
    const ctx = this.getSfxContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.045);

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.05);
  }

  /** Airy card swipe whoosh + soft snow powder rustle */
  public playWhoosh(direction: "left" | "right" = "right") {
    const ctx = this.getSfxContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = 0.22;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(1.8, now);
    const startFreq = direction === "right" ? 380 : 540;
    const endFreq = direction === "right" ? 1250 : 280;
    filter.frequency.setValueAtTime(startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + duration);
  }

  /** Soft spring snap-back sound when releasing below threshold */
  public playSnapBack() {
    const ctx = this.getSfxContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.09);

    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.11);
  }

  /** Cozy winter glockenspiel two-note chime on turn advance */
  public playTurnChime() {
    const ctx = this.getSfxContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [659.25, 880]; // E5 -> A5 warm interval

    notes.forEach((freq, idx) => {
      const start = now + idx * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.13, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.36);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + 0.38);
    });
  }

  /** Riffle cascade for deck shuffle */
  public playShuffle() {
    const ctx = this.getSfxContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    for (let i = 0; i < 6; i++) {
      const t = now + i * 0.042;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(340 + i * 55, t);
      osc.frequency.exponentialRampToValueAtTime(140, t + 0.032);

      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.038);
    }
  }

  /** Festive New Year celebration arpeggio */
  public playCelebration() {
    const ctx = this.getSfxContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const chord = [523.25, 659.25, 783.99, 987.77, 1046.5];

    chord.forEach((freq, idx) => {
      const start = now + idx * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.15, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.65);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + 0.68);
    });
  }
}

export const soundEngine = new WinterSoundEngine();
