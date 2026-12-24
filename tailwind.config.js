/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'Cairo', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: {
          950: '#070b14',
          900: '#0c1220',
          850: '#111a2e',
          800: '#162038',
          700: '#1f2d4a',
        },
        accent: {
          DEFAULT: '#38bdf8',
          strong: '#0ea5e9',
          amber: '#f59e0b',
          emerald: '#10b981',
          rose: '#f43f5e',
          violet: '#a78bfa',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(56,189,248,0.22), 0 12px 32px -12px rgba(14,165,233,0.28)',
      },
    },
  },
  plugins: [],
};
