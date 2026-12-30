/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF8F3',
        ink: '#0C1F1B',
        muted: '#5C6B67',
        brand: { DEFAULT: '#0F5C4B', deep: '#0A3F33', soft: '#13795F' },
        mint: '#DCEDE6',
        sand: '#F2E8D9',
        gold: '#C08A45',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(12,31,27,.05), 0 12px 32px -14px rgba(12,31,27,.18)',
        lift: '0 2px 6px rgba(12,31,27,.05), 0 28px 56px -24px rgba(12,31,27,.28)',
      },
      borderRadius: { '4xl': '2rem' },
    },
  },
  plugins: [],
}
