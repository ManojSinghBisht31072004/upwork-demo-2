/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#172D23',
          deep: '#0F1F18',
          moss: '#526747',
        },
        parchment: {
          DEFAULT: '#F1EBDD',
          muted: '#E6DEC9',
          dark: '#D8CEB4',
        },
        bark: '#493B2D',
        gold: {
          DEFAULT: '#B89A62',
          light: '#D4BA86',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
