/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        swish: {
          primary: '#16A34A',
          secondary: '#0F9D58',
          bg: '#FAFAF7',
          success: '#34D399', // emerald-400
          warning: '#F59E0B', // amber-500
          danger: '#EF4444', // red-500
        }
      }
    },
  },
  plugins: [],
}
