/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#092B50',
          deep: '#07213E',
          ink: '#0B2239',
        },
        burgundy: {
          DEFAULT: '#A30D45',
          hover: '#870A38',
          bright: '#D92662',
        },
        surface: {
          light: '#F4F6F9',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
