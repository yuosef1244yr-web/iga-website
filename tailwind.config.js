/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1a1a1a', // Rich Black
          light: '#2a2a2a',
          dark: '#0a0a0a',
        },
        accent: {
          DEFAULT: '#c5a059', // Gold/Brass for premium feel
          light: '#d4b77a',
          dark: '#a68241',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
