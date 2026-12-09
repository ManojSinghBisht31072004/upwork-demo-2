/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAF9F6',
        mall: {
          navy: '#0F213E',
          slate: '#1B3358',
          gold: '#D4A037',
          goldLight: '#F3E5AB',
        },
        market: {
          terracotta: '#B45309',
          amber: '#D97706',
          teal: '#0F766E',
          cream: '#F5F0E6',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Noto Sans Thai"', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Thai"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
