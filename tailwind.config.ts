import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand-inspired accent palette (demo prototype — not official Careem assets)
        brand: {
          50: "#eafaf3",
          100: "#c9f2df",
          400: "#3ddc97",
          500: "#12b76a",
          600: "#0e9155",
          700: "#0b7043",
        },
        ink: {
          900: "#0b1220",
          800: "#111a2b",
          700: "#1a2438",
          600: "#26324a",
          400: "#7c8aa5",
          300: "#a5b1c6",
        },
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
