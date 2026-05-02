/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ngo: {
          green: '#2e7d32',
          light: '#e8f5e9',
          dark: '#1b5e20',
          blue: '#1565c0',
          blueLight: '#e3f2fd'
        }
      }
    },
  },
  plugins: [],
}
