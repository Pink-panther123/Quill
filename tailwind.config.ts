import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#f6f7fb",
        surface: "#ffffff",
        ink: {
          DEFAULT: "#171523",
          soft: "#5b5872",
          faint: "#9997ab",
        },
        border: {
          DEFAULT: "#e6e5f0",
          strong: "#d3d1e3",
        },
        accent: {
          50: "#eef0ff",
          100: "#e0e3ff",
          400: "#8b7bf7",
          500: "#6d4fc7",
          600: "#5c3fb0",
          700: "#4b3396",
        },
        success: { DEFAULT: "#1f9d63", bg: "#e5f7ee" },
        warning: { DEFAULT: "#b5772e", bg: "#fbeedd" },
        danger: { DEFAULT: "#c0392b", bg: "#fbeae7" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(23, 21, 35, 0.04), 0 8px 24px rgba(23, 21, 35, 0.06)",
        "card-hover": "0 4px 8px rgba(23, 21, 35, 0.06), 0 16px 32px rgba(23, 21, 35, 0.1)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
