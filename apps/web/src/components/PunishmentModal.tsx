"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TactileButton, PlayerName } from "@repo/ui";
import {
  PUNISHMENTS,
  PUNISHMENT_STORAGE_KEY,
  PunishmentCard,
} from "@/data/punishments";
import { soundEngine } from "@/lib/sound";
import { Sparkles, RotateCcw, X, Check } from "lucide-react";

interface PunishmentModalProps {
  isOpen: boolean;
  activePlayer: PlayerName;
  onClose: () => void;
}

export const PunishmentModal: React.FC<PunishmentModalProps> = ({
  isOpen,
  activePlayer,
  onClose,
}) => {
  const [usedIds, setUsedIds] = useState<number[]>([]);
  const [activeCard, setActiveCard] = useState<PunishmentCard | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Load persisted used punishment IDs from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(PUNISHMENT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setUsedIds(parsed.filter((id): id is number => typeof id === "number"));
        }
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  const persistUsedIds = useCallback((nextIds: number[]) => {
    setUsedIds(nextIds);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(
        PUNISHMENT_STORAGE_KEY,
        JSON.stringify(nextIds)
      );
    } catch {
      // Ignore storage errors
    }
  }, []);

  const remainingPunishments = PUNISHMENTS.filter(
    (p) => !usedIds.includes(p.id)
  );

  const handleDrawCard = (card: PunishmentCard) => {
    if (usedIds.includes(card.id)) {
      // Allow re-inspecting an already drawn card without duplicating ID
      soundEngine.playClick();
      setActiveCard(card);
      return;
    }

    soundEngine.playWhoosh("right");
    soundEngine.playTurnChime();
    const nextUsed = [...usedIds, card.id];
    persistUsedIds(nextUsed);
    setActiveCard(card);
  };

  const handleRandomPick = () => {
    if (remainingPunishments.length === 0) return;
    const randomIndex = Math.floor(Math.random() * remainingPunishments.length);
    const chosen = remainingPunishments[randomIndex];
    if (chosen) {
      handleDrawCard(chosen);
    }
  };

  const handleResetDeck = () => {
    soundEngine.playShuffle();
    persistUsedIds([]);
    setActiveCard(null);
  };

  const handleCompleteAndClose = () => {
    soundEngine.playClick();
    setActiveCard(null);
    onClose();
  };

  // Close spotlight or modal on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeCard) {
          setActiveCard(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCard, isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="punishment-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => {
            if (activeCard) {
              setActiveCard(null);
            } else {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 bg-[#1A1817]/70 backdrop-blur-[3px] flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Ceza Kartı Destesi"
        >
          <motion.div
            key="punishment-modal-shell"
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 16, opacity: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90dvh] bg-[#FAF3E8] border-[3px] border-[#1A1817] rounded-[20px] shadow-[6px_6px_0px_#1A1817] flex flex-col overflow-hidden"
          >
            {/* Candy-cane top accent bar */}
            <div
              aria-hidden="true"
              className="h-2.5 w-full border-b-[3px] border-[#1A1817] shrink-0"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, #D63A3A, #D63A3A 12px, #FFFFFF 12px, #FFFFFF 24px, #143628 24px, #143628 36px, #FFFFFF 36px, #FFFFFF 48px)",
              }}
            />

            {/* Modal Header */}
            <div className="px-3.5 sm:px-5 py-3 border-b-[3px] border-[#1A1817] bg-white flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-[12px] bg-[#D63A3A] border-[2.5px] border-[#1A1817] shadow-[2px_2px_0px_#1A1817] flex items-center justify-center text-lg shrink-0">
                  🎲
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-base sm:text-xl font-bold text-[#1A1817] leading-tight">
                    Ceza Kartı Destesi
                  </h2>
                  <p className="text-[11px] sm:text-xs font-bold text-[#143628] leading-tight">
                    Sıra: <span className="text-[#D63A3A]">{activePlayer}</span>{" "}
                    • Kalan: {remainingPunishments.length} / {PUNISHMENTS.length}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 ml-auto">
                <TactileButton
                  variant="mustard"
                  size="sm"
                  onClick={handleRandomPick}
                  disabled={remainingPunishments.length === 0}
                  className="!py-1.5 !px-2.5 sm:!px-3 text-xs whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Rastgele Seç ✨</span>
                </TactileButton>

                <TactileButton
                  variant="cream"
                  size="sm"
                  onClick={handleResetDeck}
                  disabled={usedIds.length === 0}
                  title="Tüm ceza kartlarını yeniden kapat"
                  className="!py-1.5 !px-2.5 text-xs whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Desteyi Sıfırla</span>
                  <span className="sm:hidden">Sıfırla</span>
                </TactileButton>

                <TactileButton
                  variant="snow"
                  size="icon"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveCard(null);
                    onClose();
                  }}
                  aria-label="Kapat"
                  className="!p-1.5"
                >
                  <X className="w-4 h-4 text-[#1A1817]" />
                </TactileButton>
              </div>
            </div>

            {/* 20-Card Grid */}
            <div className="relative flex-1 overflow-y-auto p-3 sm:p-5">
              {remainingPunishments.length === 0 && !activeCard && (
                <div className="mb-3 bg-[#F2B749]/35 border-[2.5px] border-[#1A1817] rounded-[14px] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 shadow-[3px_3px_0px_#1A1817]">
                  <p className="text-xs sm:text-sm font-extrabold text-[#1A1817]">
                    🎉 Tüm {PUNISHMENTS.length} ceza kartı açıldı! Yeniden oynamak için desteyi sıfırlayabilirsiniz.
                  </p>
                  <TactileButton
                    variant="evergreen"
                    size="sm"
                    onClick={handleResetDeck}
                    className="!py-1 !px-3 text-xs"
                  >
                    Desteyi Sıfırla
                  </TactileButton>
                </div>
              )}

              <div
                className="grid grid-cols-3 sm:grid-cols-5 gap-2.5"
                style={{ perspective: "1000px" }}
              >
                {PUNISHMENTS.map((card) => {
                  const isUsed = hydrated && usedIds.includes(card.id);

                  return (
                    <motion.button
                      key={card.id}
                      type="button"
                      onClick={() => handleDrawCard(card)}
                      whileHover={
                        !isUsed
                          ? { y: -3, scale: 1.02 }
                          : { y: -1, scale: 1.01 }
                      }
                      whileTap={{ scale: 0.97 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 24,
                      }}
                      className={`group relative text-left rounded-[14px] border-[3px] border-[#1A1817] transition-shadow cursor-pointer min-h-[104px] sm:min-h-[116px] flex flex-col justify-between overflow-hidden ${
                        isUsed
                          ? "bg-white/95 shadow-[3px_3px_0px_#1A1817] p-2"
                          : "bg-[#143628] shadow-[4px_4px_0px_#1A1817] hover:shadow-[5px_5px_0px_#1A1817]"
                      }`}
                    >
                      {!isUsed ? (
                        /* Face-Down Festive Card */
                        <div
                          className="relative w-full h-full flex-1 flex flex-col items-center justify-center p-2 gap-1.5"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(-45deg, rgba(214,58,58,0.22), rgba(214,58,58,0.22) 10px, rgba(20,54,40,0.95) 10px, rgba(20,54,40,0.95) 20px)",
                          }}
                        >
                          <span className="px-2 py-0.5 rounded-full bg-[#F2B749] border-[2px] border-[#1A1817] shadow-[2px_2px_0px_#1A1817] text-[11px] font-display font-bold text-[#1A1817]">
                            #{String(card.id).padStart(2, "0")}
                          </span>
                          <span className="text-xl sm:text-2xl drop-shadow-[1px_1px_0px_#1A1817] group-hover:scale-110 transition-transform">
                            🎁
                          </span>
                          <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#FAF3E8]/90 text-center leading-tight">
                            Dokun
                          </span>
                        </div>
                      ) : (
                        /* Previously Drawn / Revealed Card */
                        <>
                          <div className="flex items-center justify-between gap-1 w-full">
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-extrabold border-[1.5px] border-[#1A1817] bg-[#F2B749]/45 text-[#1A1817] truncate">
                              🍬 Tatlı
                            </span>
                            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#143628] text-[#FAF3E8] text-[9px] font-extrabold shrink-0">
                              <Check className="w-2.5 h-2.5 text-[#F2B749] stroke-[3]" />
                              Yapıldı
                            </span>
                          </div>

                          <p className="text-[10px] sm:text-[11px] font-bold text-[#1A1817]/85 leading-snug line-clamp-3 my-1">
                            {card.text}
                          </p>

                          <div className="flex items-center justify-between text-[9px] font-black text-[#1A1817]/55">
                            <span>#{String(card.id).padStart(2, "0")}</span>
                            <span>{card.emoji}</span>
                          </div>
                        </>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Spotlight Reveal Overlay with Framer Motion rotateY Flip */}
              <AnimatePresence>
                {activeCard && (
                  <motion.div
                    key="spotlight-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setActiveCard(null)}
                    className="fixed inset-0 z-[60] bg-[#1A1817]/65 backdrop-blur-[2px] flex items-center justify-center p-4"
                    style={{ perspective: "1200px" }}
                  >
                    <motion.div
                      key={`flip-${activeCard.id}`}
                      initial={{ rotateY: 90, scale: 0.85, opacity: 0 }}
                      animate={{ rotateY: 0, scale: 1, opacity: 1 }}
                      exit={{ rotateY: -90, scale: 0.85, opacity: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 22,
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full max-w-[380px] bg-[#FAF3E8] border-[3px] border-[#1A1817] rounded-[20px] shadow-[6px_6px_0px_#1A1817] overflow-hidden"
                    >
                      <div
                        aria-hidden="true"
                        className="h-3 w-full border-b-[3px] border-[#1A1817]"
                        style={{
                          backgroundImage:
                            activeCard.category === "sweet"
                              ? "repeating-linear-gradient(-45deg, #F2B749, #F2B749 12px, #FFFFFF 12px, #FFFFFF 24px)"
                              : "repeating-linear-gradient(-45deg, #143628, #143628 12px, #FFFFFF 12px, #FFFFFF 24px)",
                        }}
                      />

                      <div className="p-5 sm:p-6 flex flex-col items-center text-center gap-4">
                        <div className="w-full flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border-[2px] border-[#1A1817] shadow-[2px_2px_0px_#1A1817] ${
                              activeCard.category === "sweet"
                                ? "bg-[#F2B749] text-[#1A1817]"
                                : "bg-[#143628] text-[#FAF3E8]"
                            }`}
                          >
                            {activeCard.categoryLabel}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-white border-[2px] border-[#1A1817] text-xs font-black text-[#1A1817]">
                            #{String(activeCard.id).padStart(2, "0")}
                          </span>
                        </div>

                        <div className="w-14 h-14 rounded-2xl bg-white border-[3px] border-[#1A1817] shadow-[4px_4px_0px_#1A1817] flex items-center justify-center text-3xl">
                          {activeCard.emoji}
                        </div>

                        <div className="space-y-1.5">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D63A3A] text-white text-[11px] font-extrabold border-[2px] border-[#1A1817]">
                            Ceza Sahibi: {activePlayer}
                          </span>
                          <p className="font-display text-lg sm:text-xl font-bold text-[#1A1817] leading-snug">
                            {activeCard.text}
                          </p>
                        </div>

                        <div className="w-full flex flex-col sm:flex-row gap-2 pt-1">
                          <TactileButton
                            variant="evergreen"
                            size="md"
                            onClick={handleCompleteAndClose}
                            className="flex-1"
                          >
                            <Check className="w-4 h-4 text-[#F2B749] stroke-[3]" />
                            <span>Tamamlandı & Kapat ✓</span>
                          </TactileButton>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
