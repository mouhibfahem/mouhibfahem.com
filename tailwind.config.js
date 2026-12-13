/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        night: '#0A1628',
        abyss: '#060E1B',
        sky: '#7AA7FF',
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
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
        display: ['var(--font-display)', 'var(--font-sans)', 'sans-serif'],
      },
      boxShadow: {
        frame: '0 1px 2px rgba(11,27,51,.06), 0 24px 48px -24px rgba(11,27,51,.25)',
        showcase: '0 0 0 1px rgba(255,255,255,.08), 0 40px 120px -30px rgba(74,124,255,.45)',
      },
    },
  },
  plugins: [],
};
