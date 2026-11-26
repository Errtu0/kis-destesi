import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF3E8",
        evergreen: "#143628",
        crimson: "#D63A3A",
        mustard: "#F2B749",
        snow: "#FFFFFF",
        ink: "#1A1817",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        brutal: "6px 6px 0px #1A1817",
        "brutal-sm": "4px 4px 0px #1A1817",
        "brutal-xs": "2px 2px 0px #1A1817",
      },
    },
  },
  plugins: [],
};

export default config;
