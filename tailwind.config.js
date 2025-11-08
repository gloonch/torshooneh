/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'torshoone-green': '#40d15d',
        'torshoone-green-light': '#6BBF5A',
        'torshoone-yellow': '#F7EB8A',
        'torshoone-orange': '#FF8C42',
        'torshoone-cream': '#FFF7E0',
        'torshoone-dark': '#3A3A3A',
        'torshoone-accent': '#9e2020',
      },
      fontFamily: {
        'vazir': ['Vazirmatn', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}

