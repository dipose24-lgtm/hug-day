/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'romantic-brown': '#3d2b1f',
        'primary-warm': 'hsl(20, 50%, 80%)',
        'accent-pink': 'hsl(350, 40%, 75%)',
        'hug-bg-start': 'hsl(25, 45%, 96%)',
        'hug-bg-end': 'hsl(20, 50%, 88%)',
      },
      fontFamily: {
        'heading': ['"Playfair Display"', 'serif'],
        'body': ['"Cormorant Garamond"', 'serif'],
      },
      backgroundImage: {
        'romantic-gradient': 'linear-gradient(180deg, hsl(25,45%,96%), hsl(20,50%,88%))',
      }
    },
  },
  plugins: [],
}
