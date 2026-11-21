/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#16108e',
        blue: '#1b09b7',
        electric: '#321dff',
        paper: '#f9f9f5',
        muted: '#62658a'
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        editorial: ['Instrument Serif', 'serif']
      }
    }
  },
  plugins: []
}
