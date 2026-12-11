/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#073B2A',
          'green-dark': '#042419',
          'green-deep': '#052E20',
          gold: '#FFC928',
          'gold-hover': '#FFB800',
          cream: '#FFF2D8',
          'cream-soft': '#FDF7EA',
          terracotta: '#C85A32',
          'terracotta-deep': '#A34321',
        },
      },
      fontFamily: {
        display: ['"Kaushan Script"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
