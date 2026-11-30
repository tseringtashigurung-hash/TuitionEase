import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#5B6CFF", dark: "#2640C8", soft: "#F5F6FA", ink: "#0F1535" },
      },
      fontFamily: { sans: ["var(--font-montserrat)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
