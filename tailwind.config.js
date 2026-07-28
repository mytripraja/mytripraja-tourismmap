/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        brand: {
          ink: '#0E2E2B',
          marigold: '#F3A537',
          marigoldDeep: '#D68A1F',
          vermilion: '#C13F2E',
          sage: '#6B8F71',
          sky: '#3E7C8C',
          mist: '#FAF6EF',
          slate: '#44524E',
        },
      },
    },
  },
  plugins: [],
};
