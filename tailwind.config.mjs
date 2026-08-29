/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1B5E20',    // Vert forêt THREEMEANT
          light: '#2E7D32',
          dark: '#0D3310',
        },
        secondary: {
          DEFAULT: '#E65100',    // Orange terre THREEMEANT
          light: '#F57C00',
          dark: '#B33E00',
        },
        neutral: {
          DEFAULT: '#212121',    // Gris anthracite
          light: '#757575',
          lighter: '#FAFAFA',    // Blanc cassé
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}