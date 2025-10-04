
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        seagreen: {
          DEFAULT: '#2ec4b6',
          50: '#e6fbf9',
          100: '#c0f6f1',
          200: '#8cf0e7',
          300: '#53e3d8',
          400: '#2ec4b6',
          500: '#23a89d',
          600: '#1b897f',
          700: '#176e66',
          800: '#155851',
          900: '#114841'
        }
      }
    },
  },
  plugins: [],
}
