/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js}"],
  theme: {
    extend: {
      colors: {
        tmc: {
          dark: '#0f172a',
          card: '#1e293b',
          accent: '#6366f1',
          danger: '#ef4444'
        }
      }
    },
  },
  plugins: [],
}