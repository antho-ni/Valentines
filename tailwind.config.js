/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
        title: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        cream: '#fdf7f1',
        'cream-dark': '#f3e9df',
        petal: '#fce7f3',
        whisper: '#f3e9df',
        'soft-ink': '#4a3a4a',
      },
      borderRadius: {
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
