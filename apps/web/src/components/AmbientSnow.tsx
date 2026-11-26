"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Flake {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

export const AmbientSnow: React.FC = () => {
  const [flakes, setFlakes] = useState<Flake[]>([]);

  useEffect(() => {
    const generated: Flake[] = Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: (i * 3.6 + ((i * 13) % 7)) % 100,
      size: 4 + (i % 4) * 2,
      duration: 11 + (i % 7) * 2.5,
      delay: -(i * 1.2),
      drift: (i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 7),
      opacity: 0.45 + (i % 4) * 0.14,
    }));
    setFlakes(generated);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {flakes.map((flake) => (
        <motion.span
          key={flake.id}
          initial={{ y: "-6vh", x: 0 }}
          animate={{
            y: "106vh",
            x: [0, flake.drift, -flake.drift * 0.5, 0],
          }}
          transition={{
            y: {
              duration: flake.duration,
              repeat: Infinity,
              ease: "linear",
              delay: flake.delay,
            },
            x: {
              duration: flake.duration * 0.85,
              repeat: Infinity,
              ease: "easeInOut",
              delay: flake.delay,
            },
          }}
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
          }}
          className="absolute top-0 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.6)]"
        />
      ))}
    </div>
  );
};
