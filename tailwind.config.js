/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        dm: ['"DM Sans"', 'sans-serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
      },
      colors: {
        brand: {
          bg:        '#0d0c0a',
          surface:   '#1a1814',
          primary:   '#c8843a',
          secondary: '#4a7c59',
          ivory:     '#f5f0e8',
          muted:     '#9a9080',
          highlight: '#e8c87a',
        },
      },
    },
  },
  plugins: [],
}
