/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#173F2B',
        leaf: '#6C9B55',
        botanical: '#102D20',
        ivory: '#F7F5EC',
        sage: '#DDE8D7',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        botanical: '0 24px 70px rgba(16, 45, 32, 0.14)',
      },
    },
  },
  plugins: [],
}
