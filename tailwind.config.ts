import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Cormorant Garamond'", "'Playfair Display'", "Georgia", "serif"],
        editorial: ["'Cormorant Garamond'", "'Playfair Display'", "Georgia", "serif"],
        sans: ["'Inter'", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
        mono: ["'Inter'", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
      },
      colors: {
        // Фірмова преміальна палітра «Альфа і Омега» (тепле золото в тон герба + слонова кістка + глибоке чорнило)
        edelvin: {
          blue: "#9F7E42",
          darkBlue: "#7E612E",
          deepNavy: "#101215",
          lightBlue: "#F7F2E7",
          subtle: "#FAF8F4",
          accent: "#B89352",
        },
        atelier: {
          paper: "#FAF8F4",
          ivory: "#F4F0E8",
          ink: "#121316",
          hairline: "#E8E2D7",
          gold: "#9F7E42",
          goldLight: "#C8A962",
        },
        gold: {
          50: "#FAF7EE",
          100: "#F4EED9",
          200: "#E9DCB5",
          300: "#DEC88D",
          400: "#CFB062",
          DEFAULT: "#B89352",
          600: "#9F7E42",
          700: "#7E612E",
          800: "#634D21",
          900: "#4B3A1C",
          metallic: "#C8A962",
          foil: "#D4AF37",
          light: "#F0E4C3",
          dark: "#8C6D2D",
        },
        hemlock: {
          black: "#121316",
          dark: "#17191D",
          stone: "#F4F0E8",
          canvas: "#FAF8F4",
          border: "#E8E2D7",
          borderDark: "#26282C",
          accent: "#9F7E42",
          accentHover: "#7E612E",
        },
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "gradient-flow": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "fade-in": {
          "0%": { opacity: 0 as unknown as string },
          "100%": { opacity: 1 as unknown as string },
        },
        "slide-left": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        "slide-down": {
          "0%": { transform: "translateY(-10px)", opacity: 0 as unknown as string },
          "100%": { transform: "translateY(0)", opacity: 1 as unknown as string },
        },
        "slide-up": {
          "0%": { transform: "translateY(16px)", opacity: 0 as unknown as string },
          "100%": { transform: "translateY(0)", opacity: 1 as unknown as string },
        },
        "scale-in": {
          "0%": { transform: "scale(0.97)", opacity: 0 as unknown as string },
          "100%": { transform: "scale(1)", opacity: 1 as unknown as string },
        },
      },
      animation: {
        shimmer: "shimmer 4s ease-in-out infinite",
        "gradient-flow": "gradient-flow 10s ease infinite",
        "fade-in": "fade-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "slide-left": "slide-left 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "slide-down": "slide-down 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "slide-up": "slide-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "scale-in": "scale-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
    },
  },
  plugins: [],
};
export default config;
