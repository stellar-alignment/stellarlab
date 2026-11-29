/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#07090F',
          deep: '#0C101B',
          surface: '#111726',
          elevated: '#171F33',
          card: '#111726',
        },
        border: {
          subtle: '#1A2234',
          DEFAULT: '#242F47',
          strong: '#3B4B6B',
        },
        accent: {
          blue: '#818CF8',
          'blue-hover': '#A5B4FC',
          cyan: '#38BDF8',
          violet: '#A78BFA',
          indigo: '#6366F1',
          teal: '#2DD4BF',
        },
        ink: {
          primary: '#F1F5F9',
          secondary: '#94A3B8',
          muted: '#64748B',
        },
        scientific: {
          slate: '#94A3B8',
          muted: '#64748B',
          dim: '#475569',
          light: '#F1F5F9',
          pure: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'IBM Plex Mono', 'Consolas', 'monospace'],
        display: ['Newsreader', 'Georgia', 'serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
