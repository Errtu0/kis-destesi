"use client";

import React, { useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  PanInfo,
} from "framer-motion";
import { SnowCard, PlayerName } from "@repo/ui";
import { CATEGORIES, ConversationCard } from "@/data/cards";
import { SnowBurst, SnowBurstBatch } from "./SnowBurst";
import { Sparkles, Check } from "lucide-react";

export type SwipeDirection = "left" | "right";

export interface SwipeableCardStackProps {
  deck: ConversationCard[];
  totalDeckSize: number;
  activePlayer: PlayerName;
  exitDirection: number;
  snowBatches: SnowBurstBatch[];
  onEmitSnow: (intensity: "mini" | "full", biasX?: number) => void;
  onSwipe: (direction: SwipeDirection) => void;
  onSnapBack: () => void;
}

const CARD_VARIANTS = {
  exit: (dir: number) => ({
    x: dir * 500,
    rotate: dir * 22,
    opacity: 0,
    transition: { duration: 0.25, ease: "easeOut" as const },
  }),
};

interface StackCardItemProps {
  card: ConversationCard;
  index: number;
  totalDeckSize: number;
  activePlayer: PlayerName;
  exitDirection: number;
  onEmitSnow: (intensity: "mini" | "full", biasX?: number) => void;
  onSwipe: (direction: SwipeDirection) => void;
  onSnapBack: () => void;
}

const StackCardItem = React.forwardRef<HTMLDivElement, StackCardItemProps>(
  (
    {
      card,
      index,
      totalDeckSize,
      activePlayer,
      exitDirection,
      onEmitSnow,
      onSwipe,
      onSnapBack,
    },
    ref
  ) => {
  const isTop = index === 0;
  const x = useMotionValue(0);
  const lastShedXRef = useRef(0);

  // Dynamic tilt & directional badge reveals driven by horizontal drag
  const dragRotate = useTransform(x, [-500, 0, 500], [-22, 0, 22]);
  const answeredOpacity = useTransform(x, [25, 90], [0, 1]);
  const answeredScale = useTransform(x, [25, 95], [0.85, 1.04]);
  const skipOpacity = useTransform(x, [-90, -25], [1, 0]);
  const skipScale = useTransform(x, [-95, -25], [1.04, 0.85]);

  const catMeta =
    CATEGORIES.find((c) => c.id === card.category) ?? {
      id: card.category,
      label: card.categoryLabel,
      shortLabel: card.categoryLabel,
      accentColor: "#D63A3A",
      badgeBg: "#F2B749",
      badgeText: "#1A1817",
      emoji: "❄️",
    };

  const stackScale = 1 - index * 0.045;
  const stackY = index * 11;
  const stackRotate = index === 0 ? 0 : index === 1 ? -2 : 2;

  const handleDrag = () => {
    if (!isTop) return;
    const currentX = x.get();
    if (Math.abs(currentX - lastShedXRef.current) > 45) {
      lastShedXRef.current = currentX;
      onEmitSnow("mini", currentX * 0.2);
    }
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (!isTop) return;
    if (Math.abs(info.offset.x) > 100 || Math.abs(info.velocity.x) > 500) {
      onSwipe(info.offset.x > 0 ? "right" : "left");
    } else if (Math.abs(info.offset.x) > 8) {
      onSnapBack();
    }
  };

  return (
    <motion.div
      ref={ref}
      custom={exitDirection}
      variants={CARD_VARIANTS}
      initial={{
        scale: stackScale * 0.96,
        y: stackY + 8,
        rotate: stackRotate,
        opacity: 1,
      }}
      animate={{
        scale: stackScale,
        y: stackY,
        rotate: stackRotate,
        opacity: 1,
        transition: { type: "spring", stiffness: 320, damping: 26 },
      }}
      exit="exit"
      drag={isTop ? "x" : false}
      dragSnapToOrigin={isTop}
      dragElastic={0.85}
      onDrag={isTop ? handleDrag : undefined}
      onDragEnd={isTop ? handleDragEnd : undefined}
      whileTap={isTop ? { cursor: "grabbing", scale: 1.01 } : undefined}
      style={{
        zIndex: 30 - index * 10,
        ...(isTop ? { x, rotate: dragRotate, touchAction: "pan-y" } : {}),
      }}
      className={`absolute inset-0 flex flex-col ${
        isTop
          ? "cursor-grab active:cursor-grabbing"
          : "pointer-events-none top-[22px]"
      }`}
    >
      <SnowCard
        showSnowCap={isTop}
        accentColor={catMeta.accentColor}
        className="h-full flex flex-col"
        innerClassName="flex-1 bg-[#FAF3E8]"
      >
        {/* Hide all inner text/badges on stacked background cards (index > 0) */}
        <div
          className={`relative flex-1 p-4 sm:p-5 flex flex-col justify-between gap-2 min-h-0 ${
            index > 0 ? "opacity-0 select-none pointer-events-none" : "opacity-100"
          }`}
        >
          {/* Directional Stamp Badges cleanly inside card padding below top pill row */}
          {isTop && (
            <>
              <motion.div
                style={{ opacity: answeredOpacity, scale: answeredScale }}
                className="pointer-events-none absolute top-14 left-4 z-30 -rotate-6 bg-[#143628] text-[#FAF3E8] border-[2.5px] border-[#1A1817] shadow-[3px_3px_0px_#1A1817] px-3 py-1 rounded-[12px] flex items-center gap-1 font-display font-bold text-xs tracking-wide"
              >
                <Check className="w-3.5 h-3.5 text-[#F2B749] stroke-[3]" />
                <span>CEVAPLANDI ✓</span>
              </motion.div>

              <motion.div
                style={{ opacity: skipOpacity, scale: skipScale }}
                className="pointer-events-none absolute top-14 right-4 z-30 rotate-6 bg-[#D63A3A] text-white border-[2.5px] border-[#1A1817] shadow-[3px_3px_0px_#1A1817] px-3 py-1 rounded-[12px] flex items-center gap-1 font-display font-bold text-xs tracking-wide"
              >
                <span>GEÇ →</span>
              </motion.div>
            </>
          )}

          {/* Top Meta Row */}
          <div className="flex items-center justify-between gap-2 shrink-0">
            <span
              style={{
                backgroundColor: catMeta.badgeBg,
                color: catMeta.badgeText,
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-extrabold border-[2px] border-[#1A1817] shadow-[2px_2px_0px_#1A1817] whitespace-nowrap"
            >
              <span>{catMeta.emoji}</span>
              <span className="truncate max-w-[180px] sm:max-w-[230px]">
                {card.categoryLabel}
              </span>
            </span>

            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border-[2px] border-[#1A1817] text-[11px] font-black text-[#1A1817] whitespace-nowrap shrink-0">
              <span>{card.emoji}</span>
              <span>
                #{String(card.id).padStart(2, "0")}/{totalDeckSize}
              </span>
            </span>
          </div>

          {/* Center Question Area */}
          <div className="flex-1 flex flex-col items-center justify-center text-center px-1 min-h-0 overflow-y-auto no-scrollbar">
            <div className="mb-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F2B749] border-[2px] border-[#1A1817] text-[11px] font-extrabold text-[#1A1817] shadow-[2px_2px_0px_#1A1817]">
              <Sparkles className="w-3 h-3 text-[#D63A3A]" />
              <span>Söz Sende: {activePlayer}</span>
            </div>

            <h2 className="font-display text-[16px] leading-[1.35] sm:text-[19px] sm:leading-[1.4] font-bold text-[#1A1817] tracking-tight">
              {card.question}
            </h2>
          </div>

          {/* Bottom Hint Box */}
          <div className="shrink-0 bg-white border-[2.5px] border-[#1A1817] rounded-[14px] px-3 py-2 shadow-[3px_3px_0px_#1A1817] flex items-center gap-2">
            <span
              aria-hidden="true"
              className="w-6 h-6 rounded-full bg-[#F2B749] border-[2px] border-[#1A1817] flex items-center justify-center text-xs shrink-0"
            >
              💡
            </span>
            <p className="text-[11px] sm:text-xs font-bold text-[#1A1817]/90 leading-snug text-left">
              {card.hint}
            </p>
          </div>
        </div>
      </SnowCard>
    </motion.div>
  );
  }
);
StackCardItem.displayName = "StackCardItem";

export const SwipeableCardStack: React.FC<SwipeableCardStackProps> = ({
  deck,
  totalDeckSize,
  activePlayer,
  exitDirection,
  snowBatches,
  onEmitSnow,
  onSwipe,
  onSnapBack,
}) => {
  const visibleCards = deck.slice(0, 3);

  return (
    <div className="relative w-full max-w-[360px] sm:max-w-[420px] h-full max-h-[345px] sm:max-h-[385px] min-h-[265px] mx-auto my-1">
      {/* Falling snow particle burst anchored to the card's top edge */}
      <SnowBurst batches={snowBatches} />

      <AnimatePresence mode="popLayout" custom={exitDirection}>
        {visibleCards.map((card, index) => (
          <StackCardItem
            key={card.id}
            card={card}
            index={index}
            totalDeckSize={totalDeckSize}
            activePlayer={activePlayer}
            exitDirection={exitDirection}
            onEmitSnow={onEmitSnow}
            onSwipe={onSwipe}
            onSnapBack={onSnapBack}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
