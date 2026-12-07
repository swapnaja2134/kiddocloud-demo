/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Fredoka", "cursive", "sans-serif"],
        sans: ["Nunito", "sans-serif"],
      },
      colors: {
        creamBg: "#FFFBF5",
        sandBand: "#FEF3C7",
        inkDark: "#1C1917",
        coralBrand: "#E85D4A",
        coralDark: "#C84634",
        mustardPop: "#F59E0B",
        tealAccent: "#115E59",
        whatsappGreen: "#16A34A",
      },
    },
  },
  plugins: [],
};