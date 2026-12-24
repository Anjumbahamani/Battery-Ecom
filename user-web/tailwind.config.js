/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FF6B00",
        primaryDark: "#E05A00",
        navy: "#0B2545",
        navyDark: "#06162B",
        charcoal: "#334155",
        softBg: "#F4F6F9",
        borderLight: "#E2E8F0",
        electricYellow: "#FFB703",
        emerald: "#16A34A",
        blackMain: "#06162B",
      },
      animation: {
        scroll: "scroll 20s linear infinite",
      },
      keyframes: {
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
        fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
