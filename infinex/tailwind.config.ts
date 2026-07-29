import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0A0C0F",       // primary background, near-black w/ blue cast
        panel: "#12161B",      // card / surface
        "panel-raised": "#191E24",
        line: "#262C34",       // hairlines, grid strokes
        "line-bright": "#3A424D",
        blueprint: "#4FA8FF",  // primary accent — schematic cyan-blue
        "blueprint-dim": "#2E5C8A",
        amber: "#FFB020",      // secondary accent — CTA / alert
        "amber-dim": "#8C6318",
        paper: "#E9ECEF",      // primary text
        muted: "#7B828C",      // secondary text
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(79,168,255,0.12), rgba(10,12,15,0))",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scan": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        "blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "scan": "scan 6s linear infinite",
        "blink": "blink 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
