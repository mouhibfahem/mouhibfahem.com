/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        night: '#0B1B33',
        ink: '#111827',
        muted: '#596273',
        line: '#E2E6EC',
        surface: '#F3F5F8',
        navy: '#1B3A6B',
        blue: '#2457C5',
        teal: '#0F7B78',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        frame: '0 1px 2px rgba(11,27,51,.06), 0 24px 48px -24px rgba(11,27,51,.25)',
      },
    },
  },
  plugins: [],
};
