"use client";

import React from "react";

export interface SnowCapProps {
  variant?: "card" | "header";
  className?: string;
  showCharacters?: boolean;
}

export const SnowCap: React.FC<SnowCapProps> = ({
  variant = "card",
  className = "",
  showCharacters = true,
}) => {
  if (variant === "header") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none w-full relative z-20 -mb-[5px] ${className}`}
      >
        <svg
          viewBox="0 0 800 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-[18px] sm:h-[22px] overflow-visible block"
          preserveAspectRatio="none"
        >
          <path
            d="M6 34 C6 20, 48 14, 98 20 C145 25, 190 10, 260 15 C330 20, 380 8, 455 16 C525 23, 585 10, 655 16 C715 21, 765 13, 794 24 L794 36 L6 36 Z"
            fill="#FFFFFF"
            stroke="#1A1817"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M16 33 C70 25, 140 29, 210 24 C290 19, 360 28, 450 23 C540 18, 630 28, 784 26"
            stroke="#DFEEF5"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
        {showCharacters && (
          <svg
            viewBox="0 0 44 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="hidden sm:block absolute -top-[18px] right-7 w-7 h-7 overflow-visible"
          >
            {/* Mini Evergreen Pine Tree */}
            <rect
              x="19"
              y="33"
              width="6"
              height="7"
              rx="1"
              fill="#7C4A2D"
              stroke="#1A1817"
              strokeWidth="2.2"
            />
            <path
              d="M22 6 L8 22 H15 L6 34 H38 L29 22 H36 L22 6 Z"
              fill="#143628"
              stroke="#1A1817"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M22 6 L16 14 C19 15, 25 15, 28 14 L22 6 Z"
              fill="#FFFFFF"
              stroke="#1A1817"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="22" cy="5" r="3.2" fill="#F2B749" stroke="#1A1817" strokeWidth="1.8" />
          </svg>
        )}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-full relative z-20 -mb-[10px] ${className}`}
    >
      {/* Main Accumulated Snow Mounds */}
      <svg
        viewBox="0 0 440 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-[30px] sm:h-[36px] overflow-visible block"
        preserveAspectRatio="none"
      >
        {/* Soft Snow Cap Silhouette with drips on corners */}
        <path
          d="M3 44 C3 26, 26 17, 62 22 C96 27, 126 11, 174 16 C218 21, 250 9, 298 16 C342 22, 372 12, 408 19 C426 23, 437 30, 437 44 C437 49, 427 50, 419 45 C408 39, 396 42, 386 47 C376 51, 362 44, 348 44 L88 44 C72 44, 58 51, 46 46 C35 41, 22 40, 14 46 C7 50, 3 48, 3 44 Z"
          fill="#FFFFFF"
          stroke="#1A1817"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Subtle icy snow contour highlight */}
        <path
          d="M22 36 C56 28, 92 34, 134 27 C178 20, 224 31, 272 25 C318 19, 368 30, 418 34"
          stroke="#E2F0F7"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Cute Vector Details Perched on the Card's Snow Cap */}
      {showCharacters && (
        <>
          {/* Left: Tiny Pine Tree */}
          <svg
            viewBox="0 0 40 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -top-[18px] sm:-top-[21px] left-6 sm:left-8 w-7 h-7 sm:w-8 sm:h-8 overflow-visible"
          >
            <rect
              x="17"
              y="33"
              width="6"
              height="7"
              rx="1"
              fill="#7C4A2D"
              stroke="#1A1817"
              strokeWidth="2.2"
            />
            <path
              d="M20 6 L7 22 H14 L5 34 H35 L26 22 H33 L20 6 Z"
              fill="#143628"
              stroke="#1A1817"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M20 6 L14 14 C17 15.5, 23 15.5, 26 14 L20 6 Z"
              fill="#FFFFFF"
              stroke="#1A1817"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="15" cy="26" r="2.2" fill="#D63A3A" />
            <circle cx="25" cy="28" r="2.2" fill="#F2B749" />
            <circle
              cx="20"
              cy="5"
              r="3"
              fill="#F2B749"
              stroke="#1A1817"
              strokeWidth="1.8"
            />
          </svg>

          {/* Right: Tiny Neobrutalist Snowman with Crimson Scarf */}
          <svg
            viewBox="0 0 44 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -top-[20px] sm:-top-[24px] right-6 sm:right-8 w-8 h-8 sm:w-9 sm:h-9 overflow-visible"
          >
            {/* Bottom snowball */}
            <circle
              cx="22"
              cy="33"
              r="10.5"
              fill="#FFFFFF"
              stroke="#1A1817"
              strokeWidth="2.4"
            />
            {/* Top head snowball */}
            <circle
              cx="22"
              cy="18"
              r="7.8"
              fill="#FFFFFF"
              stroke="#1A1817"
              strokeWidth="2.4"
            />
            {/* Cozy Crimson Scarf */}
            <rect
              x="14"
              y="23"
              width="16"
              height="4.5"
              rx="2.2"
              fill="#D63A3A"
              stroke="#1A1817"
              strokeWidth="2"
            />
            <path
              d="M25 26 L28 34 L24 35 L22 27 Z"
              fill="#D63A3A"
              stroke="#1A1817"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Coal Eyes & Buttons */}
            <circle cx="19.5" cy="16.8" r="1.3" fill="#1A1817" />
            <circle cx="24.5" cy="16.8" r="1.3" fill="#1A1817" />
            <circle cx="21" cy="31.5" r="1.3" fill="#1A1817" />
            <circle cx="21" cy="36" r="1.3" fill="#1A1817" />
            {/* Carrot Nose */}
            <path
              d="M22 18.2 L29 19.8 L22 21 Z"
              fill="#F2B749"
              stroke="#1A1817"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Little Beanie / Top Hat */}
            <rect
              x="14"
              y="9.5"
              width="16"
              height="2.8"
              rx="1.4"
              fill="#143628"
              stroke="#1A1817"
              strokeWidth="1.8"
            />
            <rect
              x="17"
              y="3.5"
              width="10"
              height="6.5"
              rx="1.5"
              fill="#143628"
              stroke="#1A1817"
              strokeWidth="1.8"
            />
          </svg>
        </>
      )}
    </div>
  );
};
