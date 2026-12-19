/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#F4F3F0',
        card: 'rgba(255,255,255,0.55)',
        cardBorder: 'rgba(255,255,255,0.72)',
        ink: '#1C1C1F',
        body: '#2B2B30',
        sub: '#6E6E76',
        faint: '#9C9CA3',
        line: 'rgba(28,28,31,0.12)',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'PingFang SC', 'Helvetica Neue', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 18px 40px rgba(30,30,35,0.14), 0 4px 12px rgba(30,30,35,0.08), inset 0 1px 0 rgba(255,255,255,0.85)',
        dock: '0 16px 36px rgba(30,30,35,0.20), inset 0 1px 0 rgba(255,255,255,0.9)',
        press: '0 6px 18px rgba(30,30,35,0.16), inset 0 1px 0 rgba(255,255,255,0.7)',
      },
    },
  },
  plugins: [],
}
