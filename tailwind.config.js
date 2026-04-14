/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'salon-white': '#F5F5F7',
        'salon-gold': '#D4AF37',
        'salon-charcoal': '#1A1A1B',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
        display: ['"Cinzel"', 'Georgia', 'serif'],
        script: ['"Pacifico"', 'cursive'],
      },
    },
  },
  plugins: [],
}
