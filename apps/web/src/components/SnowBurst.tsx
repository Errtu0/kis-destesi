"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface SnowBurstBatch {
  id: number;
  intensity: "mini" | "full";
  biasX?: number;
}

interface SnowBurstProps {
  batches: SnowBurstBatch[];
}

export const SnowBurst: React.FC<SnowBurstProps> = ({ batches }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-50 h-0 overflow-visible select-none"
    >
      <AnimatePresence>
        {batches.map((batch) => {
          const count = batch.intensity === "full" ? 18 : 7;
          const bias = batch.biasX ?? 0;

          return (
            <React.Fragment key={batch.id}>
              {Array.from({ length: count }, (_, idx) => {
                // Deterministic pseudo-random spread seeded by batch.id + idx
                const seed = (batch.id * 31 + idx * 17) % 97;
                const startXPercent = 8 + ((idx * (84 / count) + (seed % 9)) % 84);
                const driftX =
                  ((seed % 2 === 0 ? 1 : -1) * (18 + (seed % 45))) + bias * 0.22;
                const jumpY = -(10 + (seed % 22));
                const fallY = batch.intensity === "full" ? 135 + (seed % 95) : 75 + (seed % 55);
                const size = batch.intensity === "full" ? 7 + (seed % 8) : 6 + (seed % 5);
                const isFlakeChar = idx % 4 === 0 && batch.intensity === "full";

                return (
                  <motion.span
                    key={`${batch.id}-${idx}`}
                    initial={{
                      opacity: 1,
                      scale: 0.7,
                      x: 0,
                      y: 0,
                      rotate: 0,
                    }}
                    animate={{
                      opacity: [1, 1, 0],
                      scale: [0.85, 1.15, 0.55],
                      x: driftX,
                      y: [0, jumpY, fallY],
                      rotate: (seed % 2 === 0 ? 1 : -1) * (120 + (seed % 140)),
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: batch.intensity === "full" ? 0.85 : 0.6,
                      ease: "easeOut",
                    }}
                    style={{
                      left: `${startXPercent}%`,
                      width: isFlakeChar ? "auto" : size,
                      height: isFlakeChar ? "auto" : size,
                    }}
                    className={
                      isFlakeChar
                        ? "absolute top-1 text-sm font-black text-white drop-shadow-[1.5px_1.5px_0px_#1A1817]"
                        : "absolute top-2 rounded-full bg-white border-[2px] border-[#1A1817] shadow-[2px_2px_0px_#1A1817]"
                    }
                  >
                    {isFlakeChar ? "❄" : null}
                  </motion.span>
                );
              })}
            </React.Fragment>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
