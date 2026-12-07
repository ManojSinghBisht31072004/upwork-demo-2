/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#102D26',
          light: '#1A4238',
          dark: '#0A1E19',
        },
        ivory: {
          DEFAULT: '#F8F5EF',
          deep: '#EFEAE0',
        },
        copper: {
          DEFAULT: '#C47B50',
          dark: '#A86239',
          light: '#E8C5B0',
        },
        sage: {
          DEFAULT: '#DCE7DD',
          dark: '#B8CCB9',
        },
        charcoal: {
          DEFAULT: '#202722',
          muted: '#555E58',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
