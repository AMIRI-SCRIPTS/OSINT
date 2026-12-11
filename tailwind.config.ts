import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#050506",
          900: "#0A0A0C",
          800: "#121216",
          700: "#1B1A1D",
        },
        line: "#241619",
        crimson: "#FF2D55",
        alert: "#FF5A36",
        warn: "#FFB020",
        ok: "#3DDC97",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "glow-radial":
          "radial-gradient(ellipse at center, rgba(255,45,85,0.22), transparent 70%)",
      },
      keyframes: {
        pulseRing: {
          "0%": { opacity: "0.9", transform: "scale(0.6)" },
          "100%": { opacity: "0", transform: "scale(2.2)" },
        },
        sweep: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        pulseRing: "pulseRing 2s ease-out infinite",
        sweep: "sweep 1.4s linear infinite",
        glowPulse: "glowPulse 3.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
