/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#A9824E',
          dark: '#8A6C45',
        },
        background: {
          DEFAULT: '#101314',
          light: '#2D2D2D',
        },
        text: {
          primary: 'rgba(255, 255, 255, 0.8)',
          secondary: 'rgba(255, 255, 255, 0.6)',
          muted: 'rgba(172, 172, 172, 0.8)',
        },
      },
      fontFamily: {
        sans: ['Mulish', 'system-ui', 'sans-serif'],
        serif: ['Italiana', 'serif'],
      },
    },
  },
  plugins: [],
}

