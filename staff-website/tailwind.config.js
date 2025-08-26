/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",        // If you're using an index.html file (useful in Vite or other tools)
    "./src/**/*.{js,jsx,ts,tsx}",  // This tells Tailwind to scan all JS, JSX, TS, and TSX files inside the src folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
