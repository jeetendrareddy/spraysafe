import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#FAFBF7",
        subtle: "#F3F4F1",
        brand: {
          DEFAULT: "#166534",
          cta: "#16A34A",
          tint: "#DCFCE7",
        },
        danger: {
          DEFAULT: "#DC2626",
          dark: "#B91C1C",
          tint: "#FEF2F2",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "Noto Sans Devanagari",
          "Noto Sans Telugu",
          "Noto Sans Kannada",
          "Noto Sans Gurmukhi",
          "Nirmala UI",
          "Mangal",
          "system-ui",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
