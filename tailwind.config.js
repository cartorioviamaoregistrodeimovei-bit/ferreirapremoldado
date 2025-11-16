/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00193c',
          50: '#e6f0ff',
          100: '#cce0ff',
          200: '#99c2ff',
          300: '#66a3ff',
          400: '#3385ff',
          500: '#0066ff',
          600: '#0052cc',
          700: '#003d99',
          800: '#002966',
          900: '#00193c',
          950: '#000d1e',
        },
        accent: {
          green: '#46cc6b',
          lightGreen: '#cdffd8',
          blue: '#94b9ff',
        }
      },
    },
  },
  plugins: [],
};
