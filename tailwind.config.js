/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#09090b', // page
        surface: {
          DEFAULT: '#111115',
          card: '#131318',
          raised: '#1c1c24',
        },
        lavender: { DEFAULT: '#a78bfa', soft: '#c4b5fd' },
        text: { DEFAULT: '#f4f4f6', muted: '#94a3b8', subtle: '#64748b' },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
        display: ['Syne', '"Plus Jakarta Sans Variable"', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
