/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue-main': '#007BFF',
        'primary-blue-dark': '#1269EC',
        'primary-blue-accentLight': '#BBE2FF',
        'success-dark': '#1B5E20',
        'success-main': '#2E7D32',
        'success-light': '#4CAF50',
        'success-accent': '#C8E6C9',
        'primary-black-accentLight': '#3C3C3F',
        'error-main': '#D32F2F',
        'warning-main': '#EF6C00',
        'warning-light': '#FFB74D',
        'ta-background': '#F8FAFC',
        'offwhite': '#FAF9F6',
        'paper': '#FFFFFF',
        'custom-orange': '#FE5300', 
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(to left, #1DADFF, #ff7043)',
        // Or if you want that exact 87-degree angle from earlier:
        'brand-gradient-angled': 'linear-gradient(87deg, #1DADFF 2%, #ff7043 117.19%)',
      }
    },
  },
  plugins: [],
}