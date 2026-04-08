/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'ombre-gradient': 'linear-gradient(to bottom right, #D8B4E2, #90CAF9, #FFFFFF)',
      },
      colors: {
        brand: {
          lightPurple: '#D8B4E2',
          lightBlue: '#90CAF9',
          white: '#FFFFFF',
        }
      }
    },
  },
  plugins: [],
}
