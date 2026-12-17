/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Sans JP"', 'Roboto', 'system-ui', 'sans-serif'],
        brand: ['"Plus Jakarta Sans"', 'Roboto', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#0f1115',
          soft: '#4b5160',
          mute: '#7a8190',
        },
        accent: {
          DEFAULT: '#1a73e8',
          hover: '#1765cc',
          light: '#e8f0fe',
          text: '#1967d2',
        },
        mint: '#34a853',
        sun: '#fbbc04',
        coral: '#d93025',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(31, 38, 135, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
        'glass-lg': '0 24px 60px rgba(31, 38, 135, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.7)',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(30px,-20px,0) scale(1.06)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-8px)' },
          '40%': { transform: 'translateX(8px)' },
          '60%': { transform: 'translateX(-5px)' },
          '80%': { transform: 'translateX(5px)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.05, 0.7, 0.1, 1) both',
        drift: 'drift 18s ease-in-out infinite',
        shimmer: 'shimmer 3.5s linear infinite',
        shake: 'shake 0.36s cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};
