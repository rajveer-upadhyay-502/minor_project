/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        mono: {
          black: '#000000',
          surface: '#0A0A0A',
          card: '#111111',
          border: '#262626',
          muted: '#A3A3A3',
          white: '#FFFFFF',
        }
      }
    },
  },
  plugins: [],
}
