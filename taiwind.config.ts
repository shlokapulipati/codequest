/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        animation:{
            shimmer: "shimmer 2s infinite",
            pulse:"pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        },
        keyframes:{
            shimmer:{
                "0%":{transform: "translateX(-100%)"},
                "100%":{transform: "translateX(100%)"},
            },
        },
        backdropBlur:{
            xs: "2px",
        },
    },
  },
  plugins: [],
};