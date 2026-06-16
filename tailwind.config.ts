import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0b0b0c",
        surface: "#141416",
        bone: "#ece9e3",
        muted: "#8a8880",
        faint: "#5b5a55",
        line: "rgba(236, 233, 227, 0.10)",
        accent: {
          DEFAULT: "#2dd4bf",
          soft: "#5eead4",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-lg": ["clamp(3rem, 8vw, 7rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "display": ["clamp(2.5rem, 5vw, 4.5rem)", { lineHeight: "1.0", letterSpacing: "-0.025em" }],
      },
      letterSpacing: {
        label: "0.18em",
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        spotlight: "spotlight 2s ease 0.75s 1 forwards",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        spotlight: {
          "0%": { opacity: "0", transform: "translate(-72%, -62%) scale(0.5)" },
          "100%": {
            opacity: "1",
            transform: "translate(-50%,-40%) scale(1)",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
