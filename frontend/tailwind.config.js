/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs conformes WCAG AA
        primary: {
          DEFAULT: '#0066CC',
          dark: '#004C99',
        },
        secondary: {
          DEFAULT: '#6B7280',
          dark: '#374151',
        },
      },
    },
  },
  plugins: [],
}
