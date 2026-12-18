/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: { 950: '#1c0609', 900: '#2a0a0e', 800: '#3d0c14', 700: '#5a1220', 600: '#7a1a2b', 500: '#9b2a3c' },
        gold: { 100: '#fbf1d6', 200: '#f4e2b0', 300: '#ecd396', 400: '#e2c27a', 500: '#c9a24f', 600: '#a88232', 700: '#7d5f22' },
        ivory: { DEFAULT: '#fbf6ec', 100: '#fdfaf3', 200: '#f6eedd' },
        champagne: '#f3e5c8',
        beige: '#e9dcc3',
        ink: '#2b1a12',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        caps: ['Cinzel', '"Cormorant Garamond"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
        deva: ['"Tiro Telugu"', '"Tiro Devanagari Hindi"', 'serif'],
      },
      letterSpacing: { royal: '0.35em' },
    },
  },
  plugins: [],
};
