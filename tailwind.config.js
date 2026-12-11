/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Logo colour theme: deep navy + sunrise orange
      colors: {
        navy: {
          50: "#eef3fb",
          100: "#d9e4f5",
          200: "#b3c8ea",
          300: "#82a2d6",
          400: "#4f78bd",
          500: "#2b56a0",
          600: "#17407f",
          700: "#0d3067",
          800: "#082551",
          900: "#051a3b",
          950: "#031026",
        },
        brand: {
          50: "#fff3ea",
          100: "#ffe1cb",
          200: "#ffc197",
          300: "#ff9a5c",
          400: "#ff7a2e",
          500: "#fb5f0a",
          600: "#e04a02",
          700: "#b83905",
        },
      },
      // Type scale: nothing is smaller than 16px. Each size grows smoothly
      // from mobile (16px+) to tablet to desktop using clamp(min, fluid, max).
      fontSize: {
        xs: ["1rem", { lineHeight: "1.6" }],
        sm: ["1rem", { lineHeight: "1.6" }],
        base: ["clamp(1rem, 0.95rem + 0.25vw, 1.125rem)", { lineHeight: "1.7" }],
        lg: ["clamp(1.0625rem, 1rem + 0.35vw, 1.25rem)", { lineHeight: "1.65" }],
        xl: ["clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)", { lineHeight: "1.4" }],
        "2xl": ["clamp(1.5rem, 1.25rem + 1vw, 1.875rem)", { lineHeight: "1.3" }],
        "3xl": ["clamp(1.75rem, 1.35rem + 1.6vw, 2.5rem)", { lineHeight: "1.2" }],
        "4xl": ["clamp(2rem, 1.4rem + 2.4vw, 3.25rem)", { lineHeight: "1.12" }],
        "5xl": ["clamp(2.25rem, 1.5rem + 3vw, 3.75rem)", { lineHeight: "1.08" }],
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        ring: {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(1.7)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        ring: "ring 1.8s ease-out infinite",
      },
    },
  },
  plugins: [],
};
