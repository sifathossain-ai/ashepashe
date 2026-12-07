export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        works: ["'Work Sans'", "sans-serif"],
      },
    },
  },
  plugins: [require("daisyui")],
}
