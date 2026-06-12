/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'deep-brown': '#3A2E22',
        'cream': '#F5F0E8',
        'gold': '#B8975A',
        'mid-brown': '#6B5640',
        'warm-tan': '#C9B99A',
        'light-tan': '#EDE5D4',
      },
      fontFamily: {
        display: ['"EB Garamond"', 'Georgia', 'serif'],
        zh: ['"Noto Serif SC"', '"EB Garamond"', 'serif'],
        ui: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'wider-2': '0.18em',
      },
    },
  },
  plugins: [],
};
