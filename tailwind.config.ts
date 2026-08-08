import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        body: ["var(--font-manrope)", "sans-serif"],
        display: ["var(--font-cormorant)", "serif"],
      },
      colors: {
        ivory: "#fbf7ef",
        porcelain: "#fffdf8",
        ink: "#171310",
        coal: "#27211d",
        gold: "#b8944d",
        blush: "#d6a6a0",
        rose: "#7f3b48",
        mist: "#d7e5eb",
        moss: "#6f7562",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(23, 19, 16, 0.12)",
        glow: "0 18px 60px rgba(184, 148, 77, 0.24)",
      },
      borderRadius: {
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
