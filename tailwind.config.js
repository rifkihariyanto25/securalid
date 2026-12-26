/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    // Satu batas saja: tata letak HP di bawah 900 piksel, laptop di atasnya. Sama dengan globals.css.
    screens: { lg: '900px' },
  },
  plugins: [],
};
