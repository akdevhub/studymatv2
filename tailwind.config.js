/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FDFCF8',
        surface: '#FFFFFF',
        primary: '#4A5D4E',
        text: '#1C1C1C',
        textMuted: '#6B7280',
      },
      fontFamily: {
        sans: ['Inter Variable', 'sans-serif'],
        serif: ['Newsreader', 'Lora', 'serif'],
      }
    },
  },
  plugins: [],
}
