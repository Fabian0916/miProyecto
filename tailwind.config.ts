import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        app: {
          bg: "#EEF3F1",
          surface: "#FFFFFF",
        },
        primary: {
          DEFAULT: "#2E9683",
          light: "#DCEEE9",
          dark: "#1C6656",
        },
        secondary: {
          DEFAULT: "#0A4AA8",
          light: "#E1EAF8",
        },
        neutral: {
          DEFAULT: "#6E6E6E",
          light: "#EAEAEA",
        },
        alert: {
          DEFAULT: "#C1442B",
          light: "#F7E2DD",
        },
        ink: {
          DEFAULT: "#14201C",
          muted: "#5B6B65",
        },
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20, 32, 28, 0.06), 0 1px 12px rgba(20, 32, 28, 0.05)",
        floating: "0 8px 24px rgba(46, 150, 131, 0.35)",
      },
      keyframes: {
        scanline: {
          "0%": { top: "0%", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { top: "100%", opacity: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(0.85) rotate(-8deg)" },
          "100%": { opacity: "1", transform: "scale(1) rotate(-8deg)" },
        },
        "ring-progress": {
          from: { strokeDashoffset: "var(--ring-from, 283)" },
          to: { strokeDashoffset: "var(--ring-to, 0)" },
        },
      },
      animation: {
        scanline: "scanline 1.6s ease-in-out",
        "fade-in": "fade-in 0.35s ease-out both",
        "pop-in": "pop-in 0.45s cubic-bezier(0.34,1.56,0.64,1) both",
      },
    },
  },
  plugins: [],
};
export default config;
