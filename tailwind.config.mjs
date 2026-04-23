/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        accent: '#b58900',
        'eye-protect': '#fdf6e3',
        'flat-peter-river': '#3498db',
        'flat-belize-hole': '#2980b9',
        'flat-emerald': '#2ecc71',
        'flat-nephritis': '#27ae60',
        'flat-sunflower': '#f1c40f',
        'flat-orange': '#f39c12',
        'flat-alizarin': '#e74c3c',
        'flat-pomegranate': '#c0392b',
        'flat-midnight': '#2c3e50',
        'flat-asbestos': '#7f8c8d',
      },
      boxShadow: {
        'papercut': '4px 4px 0px rgba(0, 0, 0, 0.2)',
        'papercut-hover': '6px 6px 0px rgba(0, 0, 0, 0.15)',
      },
      fontFamily: {
        serif: ['Newsreader', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
