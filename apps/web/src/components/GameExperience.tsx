"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { flushSync } from "react-dom";
import {
  SnowCap,
  TactileButton,
  TurnBadge,
  PlayerName,
} from "@repo/ui";
import {
  CARDS,
  CATEGORIES,
  ConversationCard,
  FilterCategory,
} from "@/data/cards";
import { soundEngine } from "@/lib/sound";
import { AmbientSnow } from "./AmbientSnow";
import { SwipeableCardStack, SwipeDirection } from "./SwipeableCardStack";
import { CompletionScreen } from "./CompletionScreen";
import { SnowBurstBatch } from "./SnowBurst";
import { PunishmentModal } from "./PunishmentModal";
import {
  Volume2,
  VolumeX,
  Flame,
  RotateCcw,
  Shuffle,
  ArrowRight,
  Layers,
} from "lucide-react";

interface HistoryEntry {
  card: ConversationCard;
  previousPlayer: PlayerName;
  direction: SwipeDirection;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    if (temp !== undefined && copy[j] !== undefined) {
      copy[i] = copy[j];
      copy[j] = temp;
    }
  }
  return copy;
}

export const GameExperience: React.FC = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("all");
  const [deck, setDeck] = useState<ConversationCard[]>(() => CARDS);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [exitDirection, setExitDirection] = useState<number>(1);
  const [activePlayer, setActivePlayer] = useState<PlayerName>("Furkan");
  const [turnAdvanceCount, setTurnAdvanceCount] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [ambientEnabled, setAmbientEnabled] = useState<boolean>(false);
  const [snowBatches, setSnowBatches] = useState<SnowBurstBatch[]>([]);
  const [punishmentOpen, setPunishmentOpen] = useState<boolean>(false);

  const batchIdRef = useRef<number>(1);

  // Clean up Web Audio ambient nodes on unmount
  useEffect(() => {
    return () => {
      soundEngine.stopAmbientImmediate();
    };
  }, []);

  const remainingCount = deck.length;
  const totalDeckSize = deck.length + history.length;
  const isFinished = remainingCount === 0;

  const answeredCount = history.filter((h) => h.direction === "right").length;
  const skippedCount = history.filter((h) => h.direction === "left").length;

  const emitSnow = useCallback(
    (intensity: "mini" | "full", biasX: number = 0) => {
      const id = batchIdRef.current++;
      setSnowBatches((prev) => [...prev.slice(-5), { id, intensity, biasX }]);
      setTimeout(() => {
        setSnowBatches((prev) => prev.filter((b) => b.id !== id));
      }, 900);
    },
    []
  );

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
    if (next) {
      soundEngine.playClick();
    }
  };

  const handleToggleAmbient = () => {
    const next = !ambientEnabled;
    setAmbientEnabled(next);
    soundEngine.setAmbientEnabled(next);
    if (soundEnabled) {
      soundEngine.playClick();
    }
  };

  const handleManualTurnToggle = (nextPlayer: PlayerName) => {
    if (nextPlayer === activePlayer) return;
    soundEngine.playTurnChime();
    setActivePlayer(nextPlayer);
    setTurnAdvanceCount((c) => c + 1);
  };

  const handleCategoryChange = (cat: FilterCategory) => {
    soundEngine.playClick();
    setSelectedCategory(cat);
    const filtered =
      cat === "all" ? CARDS : CARDS.filter((c) => c.category === cat);
    setDeck(filtered);
    setHistory([]);
    emitSnow("mini", 0);
  };

  const handleSwipe = useCallback(
    (direction: SwipeDirection) => {
      const swipedCard = deck[0];
      if (!swipedCard) return;

      const dirNum = direction === "right" ? 1 : -1;
      const willFinish = deck.length <= 1;

      flushSync(() => {
        setExitDirection(dirNum);
      });

      setHistory((prev) => [
        ...prev,
        {
          card: swipedCard,
          previousPlayer: activePlayer,
          direction,
        },
      ]);
      setDeck((prev) => prev.slice(1));
      emitSnow("full", dirNum * 80);

      if (willFinish) {
        soundEngine.playCelebration();
      } else if (direction === "right") {
        soundEngine.playWhoosh("right");
        soundEngine.playTurnChime();
        setActivePlayer((prev) => (prev === "Furkan" ? "Şems" : "Furkan"));
        setTurnAdvanceCount((c) => c + 1);
      } else {
        soundEngine.playWhoosh("left");
      }
    },
    [activePlayer, deck, emitSnow]
  );

  const handleSnapBack = useCallback(() => {
    soundEngine.playSnapBack();
  }, []);

  const handleUndo = useCallback(() => {
    const last = history[history.length - 1];
    if (!last) return;

    soundEngine.playClick();
    setHistory((prev) => prev.slice(0, -1));
    setDeck((prev) => [last.card, ...prev]);
    setActivePlayer(last.previousPlayer);
    emitSnow("mini", -20);
  }, [emitSnow, history]);

  const handleShuffleRemaining = useCallback(() => {
    if (deck.length <= 1) return;
    soundEngine.playShuffle();
    emitSnow("full", 0);

    setDeck((prev) => {
      const reshuffled = shuffleArray(prev);
      if (
        reshuffled.length > 1 &&
        reshuffled[0]?.id === prev[0]?.id &&
        reshuffled[1] &&
        reshuffled[0]
      ) {
        const tmp = reshuffled[0];
        reshuffled[0] = reshuffled[1];
        reshuffled[1] = tmp;
      }
      return reshuffled;
    });
  }, [deck.length, emitSnow]);

  const handleRestartDeck = () => {
    soundEngine.playShuffle();
    emitSnow("full", 0);
    const base =
      selectedCategory === "all"
        ? CARDS
        : CARDS.filter((c) => c.category === selectedCategory);
    setDeck(shuffleArray(base));
    setHistory([]);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "ArrowRight" && !isFinished) {
        e.preventDefault();
        handleSwipe("right");
      } else if (e.key === "ArrowLeft" && !isFinished) {
        e.preventDefault();
        handleSwipe("left");
      } else if (
        (e.key === "Backspace" || e.key.toLowerCase() === "z") &&
        history.length > 0
      ) {
        e.preventDefault();
        handleUndo();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSwipe, handleUndo, history.length, isFinished]);

  const activeCategoryMeta =
    CATEGORIES.find((c) => c.id === selectedCategory) ?? CATEGORIES[0]!;

  return (
    <main className="relative h-[100dvh] max-h-[100dvh] w-full overflow-hidden flex flex-col justify-between py-2 sm:py-3 select-none">
      <AmbientSnow />

      {/* TOP CENTERED CONTAINER: HEADER + WRAPPING 10-CATEGORY BAR */}
      <div className="relative z-20 w-full max-w-3xl mx-auto px-3 shrink-0 flex flex-col gap-1.5 sm:gap-2">
        {/* 1. COMPACT HEADER BAR */}
        <header className="w-full">
          <SnowCap variant="header" showCharacters />
          <div className="bg-[#FAF3E8] border-[3px] border-[#1A1817] rounded-[18px] shadow-[5px_5px_0px_#1A1817] overflow-hidden">
            <div
              aria-hidden="true"
              className="h-2 w-full border-b-[2.5px] border-[#1A1817]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, #D63A3A, #D63A3A 10px, #FFFFFF 10px, #FFFFFF 20px, #143628 20px, #143628 30px, #FFFFFF 30px, #FFFFFF 40px)",
              }}
            />

            <div className="py-2 sm:py-2.5 px-3 sm:px-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-[11px] bg-[#143628] border-[2.5px] border-[#1A1817] shadow-[2px_2px_0px_#1A1817] flex items-center justify-center text-base sm:text-lg shrink-0">
                  🎄
                </div>
                <div className="min-w-0">
                  <h1 className="font-display text-sm sm:text-lg font-bold text-[#1A1817] leading-tight truncate">
                    Yılbaşı Sohbet Destesi
                  </h1>
                  <p className="text-[10px] sm:text-xs font-extrabold text-[#D63A3A] leading-tight">
                    Furkan & Şems • 100 Kart ❄️
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 ml-auto">
                <TurnBadge
                  activePlayer={activePlayer}
                  onToggle={handleManualTurnToggle}
                  turnCount={turnAdvanceCount}
                />

                {/* Cozy Ambient Fireplace & Winter Wind Soundscape Toggle */}
                <TactileButton
                  variant={ambientEnabled ? "crimson" : "snow"}
                  size="sm"
                  active={ambientEnabled}
                  onClick={handleToggleAmbient}
                  aria-pressed={ambientEnabled}
                  aria-label={
                    ambientEnabled
                      ? "Şömine ve Rüzgar Sesini Kapat"
                      : "Şömine ve Rüzgar Sesini Aç"
                  }
                  title="Şömine Çıtırtısı & Kış Rüzgarı Ambiyansı"
                  className="!px-2 sm:!px-2.5 !py-1.5 !text-[11px] sm:!text-xs whitespace-nowrap"
                >
                  <Flame
                    className={`w-3.5 h-3.5 shrink-0 ${
                      ambientEnabled
                        ? "text-[#F2B749] fill-[#F2B749] animate-pulse"
                        : "text-[#D63A3A]"
                    }`}
                  />
                  <span className="hidden md:inline">Şömine & Rüzgar</span>
                  <span className="hidden sm:inline md:hidden">Şömine</span>
                </TactileButton>

                {/* Card & Button SFX Toggle */}
                <TactileButton
                  variant={soundEnabled ? "mustard" : "snow"}
                  size="icon"
                  onClick={handleToggleSound}
                  aria-label={
                    soundEnabled ? "Efekt Sesini Kapat" : "Efekt Sesini Aç"
                  }
                  title={
                    soundEnabled ? "Kart Efektleri Açık" : "Kart Efektleri Kapalı"
                  }
                  className="!p-1.5 sm:!p-2"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-4 h-4 text-[#1A1817]" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-[#1A1817]/60" />
                  )}
                </TactileButton>
              </div>
            </div>
          </div>
        </header>

        {/* 2. COMPACT WRAPPING 10-CATEGORY FILTER + KALAN KART BAR */}
        <section
          aria-label="Kategori Seçimi ve İlerleme"
          className="flex flex-wrap items-center justify-center gap-1"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count =
              cat.id === "all"
                ? CARDS.length
                : CARDS.filter((c) => c.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold whitespace-nowrap border-[2px] border-[#1A1817] transition-all cursor-pointer leading-none ${
                  isSelected
                    ? "bg-[#143628] text-[#FAF3E8] translate-x-[1px] translate-y-[1px] shadow-[1.5px_1.5px_0px_#1A1817]"
                    : "bg-[#FAF3E8] text-[#1A1817] shadow-[2.5px_2.5px_0px_#1A1817] hover:bg-white"
                }`}
              >
                <span className="text-[11px]">{cat.emoji}</span>
                <span>{cat.shortLabel}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold leading-none ${
                    isSelected
                      ? "bg-[#F2B749] text-[#1A1817]"
                      : "bg-white text-[#1A1817]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

          <div className="inline-flex items-center gap-1 bg-[#F2B749] border-[2px] border-[#1A1817] rounded-full px-2.5 py-1 shadow-[2.5px_2.5px_0px_#1A1817] text-[11px] font-extrabold whitespace-nowrap text-[#1A1817] leading-none">
            <Layers className="w-3 h-3 text-[#143628] shrink-0" />
            <span>
              Kalan Kart: {remainingCount} / {totalDeckSize}
            </span>
          </div>
        </section>
      </div>

      {/* 3. CENTER RESPONSIVE SWIPEABLE CARD STACK */}
      <section
        aria-label="Soru Kartları"
        className="relative z-20 flex-1 min-h-0 w-full px-3 flex items-center justify-center"
      >
        {isFinished ? (
          <CompletionScreen
            answeredCount={answeredCount}
            skippedCount={skippedCount}
            categoryTitle={activeCategoryMeta.label}
            onRestartDeck={handleRestartDeck}
            onSelectAllCategories={() => handleCategoryChange("all")}
            isFiltered={selectedCategory !== "all"}
          />
        ) : (
          <SwipeableCardStack
            deck={deck}
            totalDeckSize={totalDeckSize}
            activePlayer={activePlayer}
            exitDirection={exitDirection}
            snowBatches={snowBatches}
            onEmitSnow={emitSnow}
            onSwipe={handleSwipe}
            onSnapBack={handleSnapBack}
          />
        )}
      </section>

      {/* 4. BOTTOM TACTILE ACTION BUTTONS */}
      <footer className="relative z-20 w-full max-w-[360px] sm:max-w-[420px] mx-auto px-3 shrink-0 flex flex-col items-center gap-1.5">
        <TactileButton
          variant="evergreen"
          size="sm"
          onClick={() => {
            soundEngine.playClick();
            setPunishmentOpen(true);
          }}
          aria-label="Ceza Kartı Çek"
          className="w-full !py-2 !px-3 text-xs sm:text-sm whitespace-nowrap"
        >
          <span>🎲 Ceza Kartı Çek</span>
        </TactileButton>

        <div className="w-full grid grid-cols-3 gap-2 sm:gap-2.5">
          <TactileButton
            variant="cream"
            size="sm"
            onClick={handleUndo}
            disabled={history.length === 0}
            aria-label="Önceki Karta Dön (Geri Al)"
            className="w-full !py-2 !px-2.5 sm:!py-2.5 text-xs sm:text-sm whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>Geri Al</span>
          </TactileButton>

          <TactileButton
            variant="mustard"
            size="sm"
            onClick={handleShuffleRemaining}
            disabled={remainingCount <= 1}
            aria-label="Kalan Kartları Karıştır"
            className="w-full !py-2 !px-2.5 sm:!py-2.5 text-xs sm:text-sm whitespace-nowrap"
          >
            <Shuffle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>Karıştır</span>
          </TactileButton>

          <TactileButton
            variant="crimson"
            size="sm"
            onClick={() => handleSwipe("right")}
            disabled={isFinished}
            aria-label="Sonraki Karta Geç"
            className="w-full !py-2 !px-2.5 sm:!py-2.5 text-xs sm:text-sm whitespace-nowrap"
          >
            <span>Sonraki</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </TactileButton>
        </div>

        <p className="text-[10px] sm:text-[11px] font-bold text-[#FAF3E8] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] text-center leading-tight">
          ← Sola kaydır: Geç • Sağa kaydır: Cevapla & Sırayı Devret →
        </p>
      </footer>

      {/* 5. CEZA KARTI DESTESİ MODAL */}
      <PunishmentModal
        isOpen={punishmentOpen}
        activePlayer={activePlayer}
        onClose={() => setPunishmentOpen(false)}
      />
    </main>
  );
};
