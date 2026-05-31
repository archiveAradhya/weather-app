/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
      },
      boxShadow: {
        glow: '0 28px 90px rgba(45, 212, 191, 0.24)',
        panel: '0 24px 80px rgba(15, 23, 42, 0.18)',
        'panel-dark': '0 24px 80px rgba(0, 0, 0, 0.38)',
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -14px, 0)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseRing: {
          '0%, 100%': { transform: 'scale(0.96)', opacity: '0.65' },
          '50%': { transform: 'scale(1.06)', opacity: '0.25' },
        },
      },
      animation: {
        gradient: 'gradientShift 18s ease infinite',
        float: 'float 8s ease-in-out infinite',
        shimmer: 'shimmer 2.6s linear infinite',
        fadeUp: 'fadeUp 650ms ease both',
        pulseRing: 'pulseRing 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
