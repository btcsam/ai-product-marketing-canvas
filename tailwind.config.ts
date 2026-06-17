import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          bg: "#f5f6f8",
          panel: "#ffffff",
          line: "#dde3ea",
          ink: "#172033",
          muted: "#657084"
        }
      },
      boxShadow: {
        soft: "0 12px 34px rgba(23, 32, 51, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
