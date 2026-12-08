import type { Config } from "tailwindcss";
export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17211f",
        muted: "#687572",
        paper: "#f6f8f6",
        brand: { DEFAULT: "#287c70", dark: "#1e6259", soft: "#e4f2ee" },
      },
      boxShadow: { soft: "0 8px 30px rgba(20,50,44,.06)" },
    },
  },
  plugins: [],
} satisfies Config;
