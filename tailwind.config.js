/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0f0e15',
        panel: '#17151f',
        line: '#2b2838',
        ink: '#edebf3',
        soft: '#b0acbf',
        accent: '#a794ff',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
