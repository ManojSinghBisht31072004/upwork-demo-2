/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#071324',
          900: '#0B1B30',
          800: '#13294B',
          700: '#1E3A63',
        },
        steel: {
          600: '#1D4ED8',
          500: '#2563EB',
          400: '#60A5FA',
          300: '#93C5FD',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
