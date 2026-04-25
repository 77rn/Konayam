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
        'konayam-blue': '#004fff',
        'konayam-light-blue': '#e6f0ff',
      },
    },
  },
  plugins: [],
}