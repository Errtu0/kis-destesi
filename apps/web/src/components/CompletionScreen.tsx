"use client";

import React from "react";
import { motion } from "framer-motion";
import { SnowCard, TactileButton } from "@repo/ui";
import { RotateCcw, Sparkles, PartyPopper } from "lucide-react";

interface CompletionScreenProps {
  answeredCount: number;
  skippedCount: number;
  categoryTitle: string;
  onRestartDeck: () => void;
  onSelectAllCategories: () => void;
  isFiltered: boolean;
}

const CONFETTI_COLORS = ["#D63A3A", "#F2B749", "#143628", "#FFFFFF"];

export const CompletionScreen: React.FC<CompletionScreenProps> = ({
  answeredCount,
  skippedCount,
  categoryTitle,
  onRestartDeck,
  onSelectAllCategories,
  isFiltered,
}) => {
  return (
    <div className="relative w-full max-w-[360px] sm:max-w-[420px] mx-auto flex items-center justify-center my-2">
      {/* Celebratory Confetti & Snow Burst */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-visible z-40"
      >
        {Array.from({ length: 24 }, (_, idx) => {
          const angle = (idx / 24) * Math.PI * 2;
          const distance = 85 + (idx % 5) * 28;
          const targetX = Math.cos(angle) * distance;
          const targetY = Math.sin(angle) * distance - 18;
          const color = CONFETTI_COLORS[idx % CONFETTI_COLORS.length];

          return (
            <motion.span
              key={idx}
              initial={{ opacity: 1, scale: 0, x: 0, y: 0, rotate: 0 }}
              animate={{
                opacity: [1, 1, 0],
                scale: [0.5, 1.15, 0.8],
                x: targetX,
                y: [0, targetY, targetY + 60],
                rotate: idx * 45,
              }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              style={{ backgroundColor: color }}
              className="absolute left-1/2 top-1/2 w-3 h-3 rounded-sm border-[2px] border-[#1A1817] shadow-[1.5px_1.5px_0px_#1A1817]"
            />
          );
        })}
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className="w-full"
      >
        <SnowCard
          showSnowCap
          accentColor="#143628"
          innerClassName="bg-[#FAF3E8]"
        >
          <div className="p-4 sm:p-6 text-center flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#F2B749] border-[3px] border-[#1A1817] shadow-[3px_3px_0px_#1A1817] flex items-center justify-center">
              <PartyPopper className="w-6 h-6 text-[#1A1817]" />
            </div>

            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#143628] text-[#FAF3E8] text-[11px] font-extrabold border-[2px] border-[#1A1817]">
                {categoryTitle} Tamamlandı!
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A1817]">
                Harika Sohbetti, Furkan & Şems! 🎄
              </h2>
              <p className="text-xs font-semibold text-[#1A1817]/80 max-w-xs mx-auto">
                Destedeki tüm kartların sonuna geldiniz. Yeni yılınız sıcacık
                kahkahalar ve unutulmaz anılarla dolsun!
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 w-full">
              <div className="bg-white border-[2.5px] border-[#1A1817] rounded-[14px] p-2 shadow-[3px_3px_0px_#1A1817]">
                <div className="text-lg sm:text-xl font-display font-bold text-[#143628]">
                  {answeredCount}
                </div>
                <div className="text-[11px] font-bold text-[#1A1817]/75">
                  Cevaplanan Kart
                </div>
              </div>
              <div className="bg-white border-[2.5px] border-[#1A1817] rounded-[14px] p-2 shadow-[3px_3px_0px_#1A1817]">
                <div className="text-lg sm:text-xl font-display font-bold text-[#D63A3A]">
                  {skippedCount}
                </div>
                <div className="text-[11px] font-bold text-[#1A1817]/75">
                  Geçilen Kart
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 w-full pt-0.5">
              <TactileButton
                variant="crimson"
                size="sm"
                onClick={onRestartDeck}
                className="flex-1 !py-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Yeniden Karıştır</span>
              </TactileButton>

              {isFiltered && (
                <TactileButton
                  variant="mustard"
                  size="sm"
                  onClick={onSelectAllCategories}
                  className="flex-1 !py-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Tüm 100 Kart</span>
                </TactileButton>
              )}
            </div>
          </div>
        </SnowCard>
      </motion.div>
    </div>
  );
};
