/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#667eea',
          50: '#f5f7ff',
          100: '#ebf0ff',
          200: '#d6e1ff',
          300: '#b3c7ff',
          400: '#8da9ff',
          500: '#667eea',
          600: '#5568d3',
          700: '#4451b8',
          800: '#343b9c',
          900: '#252a80',
        },
        secondary: {
          DEFAULT: '#764ba2',
          50: '#f8f5fa',
          100: '#f1ebf5',
          200: '#e3d7eb',
          300: '#d0bbdd',
          400: '#b898cc',
          500: '#764ba2',
          600: '#643e8a',
          700: '#533372',
          800: '#42285a',
          900: '#321f43',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
