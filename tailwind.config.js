/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d9ecff',
          200: '#b8dcff',
          300: '#84c5ff',
          400: '#4aa6ff',
          500: '#1f86f2',
          600: '#166ad1',
          700: '#1557ab',
          800: '#164b8a',
          900: '#163f72',
        },
      },
      boxShadow: {
        soft: '0 20px 50px rgba(20, 70, 140, 0.12)',
      },
    },
  },
  plugins: [],
};
