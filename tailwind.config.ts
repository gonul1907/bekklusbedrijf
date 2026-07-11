import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d8ff',
          300: '#a0bdff',
          400: '#7499ff',
          500: '#4d75ff',
          600: '#2a51f7',
          700: '#1a3de4',
          800: '#1a30b8',
          900: '#0F172A',
          950: '#080d1a',
        },
        gold: {
          50:  '#fef9ee',
          100: '#fdf0d0',
          200: '#faddaa',
          300: '#f7c96e',
          400: '#f3b042',
          500: '#C9A227',
          600: '#b8891c',
          700: '#976b18',
          800: '#7a5319',
          900: '#64441a',
        },
      },
      fontFamily: {
        poppins: ['var(--font-poppins)', 'sans-serif'],
        sans:    ['var(--font-poppins)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #C9A227, #f3b042)',
      },
      boxShadow: {
        'gold':       '0 4px 24px rgba(201,162,39,0.35)',
        'navy':       '0 4px 24px rgba(15,23,42,0.35)',
        'card':       '0 2px 15px rgba(0,0,0,0.07)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.13)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        float:        'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
}

export default config
