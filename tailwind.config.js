/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#143322',
        'primary-light': '#1e4a31',
        'primary-dark': '#0d2318',
        rust: '#B65A2F',
        'rust-light': '#c96d40',
        'rust-dark': '#9a4a25',
        cream: '#F9F2E4',
        'cream-dark': '#EFE6D0',
        'cream-darker': '#E3D5BA',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 7vw, 6.5rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.25rem, 5vw, 4.5rem)', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.75rem, 3.5vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-mid': 'floatMid 4.5s ease-in-out infinite',
        'float-fast': 'floatFast 3.5s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(var(--tw-rotate, 0deg))' },
          '50%': { transform: 'translateY(-18px) rotate(var(--tw-rotate, 0deg))' },
        },
        floatMid: {
          '0%, 100%': { transform: 'translateY(0px) rotate(var(--tw-rotate, 0deg))' },
          '50%': { transform: 'translateY(-12px) rotate(var(--tw-rotate, 0deg))' },
        },
        floatFast: {
          '0%, 100%': { transform: 'translateY(0px) rotate(var(--tw-rotate, 0deg))' },
          '50%': { transform: 'translateY(-8px) rotate(var(--tw-rotate, 0deg))' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
