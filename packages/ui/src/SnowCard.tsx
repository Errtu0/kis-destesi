"use client";

import React from "react";
import { SnowCap } from "./SnowCap";

export interface SnowCardProps {
  children: React.ReactNode;
  showSnowCap?: boolean;
  showCandyStripe?: boolean;
  accentColor?: string;
  className?: string;
  innerClassName?: string;
}

export const SnowCard: React.FC<SnowCardProps> = ({
  children,
  showSnowCap = true,
  showCandyStripe = true,
  accentColor = "#D63A3A",
  className = "",
  innerClassName = "",
}) => {
  return (
    <div className={`relative w-full select-none ${className}`}>
      {showSnowCap && <SnowCap variant="card" showCharacters />}

      <div
        className={`relative w-full bg-[#FAF3E8] border-[3px] border-[#1A1817] rounded-[20px] shadow-[6px_6px_0px_#1A1817] overflow-hidden flex flex-col ${innerClassName}`}
      >
        {showCandyStripe && (
          <div
            aria-hidden="true"
            className="w-full h-3 border-b-[3px] border-[#1A1817] shrink-0"
            style={{
              backgroundImage: `repeating-linear-gradient(
                -45deg,
                ${accentColor},
                ${accentColor} 12px,
                #FFFFFF 12px,
                #FFFFFF 24px
              )`,
            }}
          />
        )}

        <div className="flex-1 flex flex-col min-h-0">{children}</div>
      </div>
    </div>
  );
};
