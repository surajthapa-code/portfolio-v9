import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      colors: {
        // Neutral base (90%)
        canvas: "#FFFFFF",
        ink: "#000000",
        surface: "#F5F5F5",
        hairline: "#E5E5E5",
        muted: "#666666",
        // Bright Cerulean accent system (8% cerulean, 2% warm coral complement)
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
        "accent-hover": "rgb(var(--accent-hover-rgb) / <alpha-value>)",
        "accent-bright": "rgb(var(--accent-bright-rgb) / <alpha-value>)",
        "accent-tint": "rgb(var(--accent-tint-rgb) / <alpha-value>)",
        "accent-border": "rgb(var(--accent-border-rgb) / <alpha-value>)",
        "accent-fg": "rgb(var(--accent-fg-rgb) / <alpha-value>)",
        complement: "rgb(var(--complement-rgb) / <alpha-value>)",
      },
    },
  },
  plugins: [],
};

export default config;
