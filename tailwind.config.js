/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          950: '#030106',
          900: '#080414',
          800: '#0d0820',
          700: '#15102e',
          600: '#1d1640',
        },
        velvet: {
          900: '#1e0d3c',
          800: '#2a1158',
          700: '#3b1976',
          600: '#5b2bb8',
          500: '#7c3aed',
          400: '#9333ea',
          300: '#a855f7',
          200: '#c084fc',
        },
        blush: {
          600: '#db2777',
          500: '#ec4899',
          400: '#f472b6',
          300: '#f9a8d4',
          200: '#fbcfe8',
          100: '#fce7f3',
        },
        argent: {
          100: '#fafafa',
          200: '#e8e8ec',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
      },
      letterSpacing: {
        widest: '0.25em',
        extreme: '0.4em',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow-pink': '0 0 80px -10px rgba(244, 114, 182, 0.35)',
        'glow-purple': '0 0 90px -10px rgba(168, 85, 247, 0.4)',
        'glow-silver': '0 0 60px -15px rgba(212, 212, 216, 0.25)',
        'inset-glow': 'inset 0 0 40px rgba(168, 85, 247, 0.08)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-slower': 'float 14s ease-in-out infinite',
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'gradient': 'gradient 12s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '33%': { transform: 'translateY(-20px) translateX(10px)' },
          '66%': { transform: 'translateY(10px) translateX(-15px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
