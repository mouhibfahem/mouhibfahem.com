/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#16181D',
        muted: '#5A6170',
        line: '#E3E6EB',
        navy: { DEFAULT: '#1B3A6B', dark: '#132A4F' },
      },
      fontFamily: {
        sans: ['var(--font-plex)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
