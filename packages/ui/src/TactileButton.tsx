"use client";

import React from "react";

export type TactileButtonVariant =
  | "crimson"
  | "evergreen"
  | "mustard"
  | "snow"
  | "cream";

export type TactileButtonSize = "sm" | "md" | "lg" | "icon";

export interface TactileButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: TactileButtonVariant;
  size?: TactileButtonSize;
  active?: boolean;
  children: React.ReactNode;
}

const VARIANT_STYLES: Record<TactileButtonVariant, string> = {
  crimson: "bg-[#D63A3A] text-white hover:bg-[#df4444]",
  evergreen: "bg-[#143628] text-[#FAF3E8] hover:bg-[#1b4634]",
  mustard: "bg-[#F2B749] text-[#1A1817] hover:bg-[#f6c15c]",
  snow: "bg-[#FFFFFF] text-[#1A1817] hover:bg-[#f8fafc]",
  cream: "bg-[#FAF3E8] text-[#1A1817] hover:bg-[#f4ead8]",
};

const SIZE_STYLES: Record<TactileButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs sm:text-sm rounded-[14px] gap-1.5",
  md: "px-4 py-2.5 text-sm sm:text-base rounded-[16px] gap-2",
  lg: "px-5 py-3 text-base sm:text-lg rounded-[20px] gap-2.5",
  icon: "p-2.5 rounded-[14px] aspect-square",
};

export const TactileButton = React.forwardRef<
  HTMLButtonElement,
  TactileButtonProps
>(
  (
    {
      variant = "snow",
      size = "md",
      active = false,
      className = "",
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const depressedClasses = active
      ? "translate-x-[3px] translate-y-[3px] shadow-[1px_1px_0px_#1A1817]"
      : "shadow-[4px_4px_0px_#1A1817] hover:-translate-y-[1px] hover:shadow-[5px_5px_0px_#1A1817] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0px_#1A1817]";

    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        className={`inline-flex items-center justify-center font-bold border-[3px] border-[#1A1817] select-none transition-all duration-100 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D63A3A] focus-visible:ring-offset-2 disabled:opacity-45 disabled:pointer-events-none disabled:shadow-[2px_2px_0px_#1A1817] disabled:translate-x-[2px] disabled:translate-y-[2px] ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${depressedClasses} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

TactileButton.displayName = "TactileButton";
