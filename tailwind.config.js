/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#104911",
        secondary: {
          DEFAULT: "#548C2F",
          25: "#c0d05c", // Lighter green
          50: "#aab03c", // GREEN
        },
        highlight: {
          DEFAULT: "#FFD449", // YELLOW GOLDY
          10: "#fffff0", // LIGHTER THAN ECRU
          25: "#fff7dc", // ECRU COLOUR
          100: "#F9A620", // ORANGE
        },
        black: "#000",
        gray: {
          DEFAULT: "#afb3aa",
          50: "#c4c1ab",
        },
      },
      fontFamily: {
        pthin: ["Poppins-Thin", "sans-serif"],
        pextralight: ["Poppins-ExtraLight", "sans-serif"],
        plight: ["Poppins-Light", "sans-serif"],
        pregular: ["Poppins-Regular", "sans-serif"],
        pmedium: ["Poppins-Medium", "sans-serif"],
        psemibold: ["Poppins-SemiBold", "sans-serif"],
        pbold: ["Poppins-Bold", "sans-serif"],
        pextrabold: ["Poppins-ExtraBold", "sans-serif"],
        pblack: ["Poppins-Black", "sans-serif"],
      },
    },
  },
  plugins: [],
};
