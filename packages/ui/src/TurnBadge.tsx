"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

export type PlayerName = "Furkan" | "Şems";

export interface TurnBadgeProps {
  activePlayer: PlayerName;
  onToggle: (nextPlayer: PlayerName) => void;
  turnCount?: number;
  className?: string;
}

export const TurnBadge: React.FC<TurnBadgeProps> = ({
  activePlayer,
  onToggle,
  turnCount = 0,
  className = "",
}) => {
  const players: PlayerName[] = ["Furkan", "Şems"];

  return (
    <motion.div
      key={`turn-shell-${turnCount}`}
      initial={turnCount > 0 ? { scale: 0.95 } : false}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      className={`relative inline-flex items-center bg-white border-[2.5px] border-[#1A1817] rounded-full p-0.5 shadow-[3px_3px_0px_#1A1817] select-none shrink-0 ${className}`}
      role="group"
      aria-label="Sıra Kimde Seçici"
    >
      <span className="hidden sm:inline-flex items-center gap-1 pl-2 pr-1 text-[11px] font-extrabold uppercase tracking-wide text-[#143628] whitespace-nowrap">
        <Sparkles className="w-3 h-3 text-[#D63A3A]" />
        Sıra:
      </span>

      <div className="relative flex items-center gap-0.5">
        {players.map((player) => {
          const isActive = activePlayer === player;
          return (
            <button
              key={player}
              type="button"
              onClick={() => onToggle(player)}
              aria-pressed={isActive}
              className={`relative z-10 px-2.5 py-1 rounded-full text-xs font-extrabold whitespace-nowrap transition-colors duration-150 cursor-pointer flex items-center gap-1 ${
                isActive ? "text-white" : "text-[#1A1817]/75 hover:text-[#1A1817]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeTurnPill"
                  transition={{
                    type: "spring",
                    stiffness: 440,
                    damping: 28,
                  }}
                  className={`absolute inset-0 rounded-full border-[2px] border-[#1A1817] -z-10 ${
                    player === "Furkan" ? "bg-[#143628]" : "bg-[#D63A3A]"
                  }`}
                />
              )}
              <span className="text-[11px]">
                {player === "Furkan" ? "🎄" : "✨"}
              </span>
              <span>{player}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="popLayout">
        {turnCount > 0 && (
          <motion.span
            key={`burst-${turnCount}`}
            initial={{ opacity: 1, scale: 0.4, y: 0 }}
            animate={{ opacity: 0, scale: 1.5, y: -12 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="pointer-events-none absolute -top-2 right-1.5 text-[11px] font-black text-[#F2B749] drop-shadow-[1px_1px_0px_#1A1817]"
          >
            ★
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
