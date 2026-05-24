import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: "#effafe",
          100: "#dff4fb",
          500: "#1d9fc5",
          600: "#147f9e",
          700: "#12667f",
        },
        mint: {
          100: "#ddf8ef",
          500: "#2fbf91",
          600: "#239b77",
        },
        coral: {
          100: "#ffe8de",
          500: "#f47b5d",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "Noto Sans JP",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 18px 50px rgba(18, 102, 127, 0.14)",
      },
    },
  },
  plugins: [],
} satisfies Config;
