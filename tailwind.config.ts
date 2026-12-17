import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-be-vietnam)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "var(--font-be-vietnam)", "sans-serif"],
      },
      keyframes: {
        "card-flip": {
          "0%": { transform: "rotateY(0deg) scale(0.95)" },
          "50%": { transform: "rotateY(180deg) scale(1.04)" },
          "100%": { transform: "rotateY(360deg) scale(1)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(139, 92, 246, 0.35)" },
          "50%": { boxShadow: "0 0 36px rgba(236, 72, 153, 0.65)" },
        }
      },
      animation: {
        "card-flip": "card-flip 0.85s cubic-bezier(0.22, 1, 0.36, 1)",
        "float-slow": "float-slow 3.5s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
