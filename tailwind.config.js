/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#0ABAB5',
        secondary: '#56DFCF', 
        accent: '#ADEED9',
        background: '#FFEDF3',
      },
    },
  },
  plugins: [],
};