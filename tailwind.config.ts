import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Syne", "sans-serif"],
        serif: ["Source Serif 4", "serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      colors: {
        cream: {
          50: "#faf8f5",
          100: "#f4f0ea",
          200: "#e8e4de",
          300: "#d4cec4",
          400: "#b8a890",
          500: "#8a857e",
        },
        ink: {
          900: "#1a1816",
          800: "#2a2520",
          700: "#3a3530",
          600: "#5a5550",
        },
        warm: {
          DEFAULT: "#c9956b",
          light: "#e8b98a",
          dark: "#8a6a45",
        },
        ocean: {
          DEFAULT: "#7eb8d4",
          light: "#a8d4e8",
          dark: "#4a8aaa",
        },
        violet: {
          DEFAULT: "#b48ec9",
          light: "#d4b8e4",
          dark: "#8a6aad",
        },
        mint: {
          DEFAULT: "#8bc99b",
          light: "#b8e4c8",
          dark: "#5a9a6a",
        },
        gold: {
          DEFAULT: "#fbbf24",
          dark: "#d4a020",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        "fade-up-delay-1": "fadeUp 0.8s ease forwards 0.2s",
        "fade-up-delay-2": "fadeUp 0.8s ease forwards 0.4s",
        "fade-up-delay-3": "fadeUp 0.8s ease forwards 0.6s",
        "fade-up-delay-4": "fadeUp 0.8s ease forwards 0.8s",
        "fade-up-delay-5": "fadeUp 0.8s ease forwards 1.0s",
        breathe: "breathe 2s ease infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
