/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#090B1D',
        deepPurple: '#241638',
        softPink: '#F3B8D0',
        champagne: '#D6B77A',
        warmWhite: '#FFF8F2',
        lavender: '#A99BCB',
        parchment: '#FBF6EE',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Jost"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', '"Cormorant Garamond"', 'cursive'],
      },
    },
  },
  plugins: [],
};
