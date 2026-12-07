/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Fraunces", "Georgia", "serif"],
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
      colors: {
        slateDeep: "#0F172A",
        mintMist: "#ECFDF5",
        cloudSky: "#F0F9FF",
        wispLavender: "#F5F3FF",
        cobaltPop: "#2563EB",
        violetPop: "#7C3AED",
        emeraldFresh: "#10B981",
      },
    },
  },
  plugins: [],
};