/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        farm: {
          50: '#EEF7F0',
          100: '#D8EEDB',
          200: '#B2DDB8',
          300: '#7FC48B',
          400: '#4DA65E',
          500: '#2E7D32',
          600: '#236628',
          700: '#1B5E20',
          800: '#154719',
          900: '#0F3312',
        },
        earth: {
          50: '#FAF7F2',
          100: '#F2ECE1',
          200: '#E4D8C4',
          300: '#CEBAA0',
          400: '#B09270',
          500: '#8D6E4C',
          600: '#6D4C30',
          700: '#533923',
          800: '#3B2818',
          900: '#26190F',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans Telugu"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 10px rgba(27, 94, 32, 0.08)',
        mic: '0 12px 30px rgba(27, 94, 32, 0.30)',
      },
      keyframes: {
        pulseRing: {
          '0%': { transform: 'scale(0.95)', opacity: '0.75' },
          '70%': { transform: 'scale(1.38)', opacity: '0' },
          '100%': { transform: 'scale(1.38)', opacity: '0' },
        },
        soundBar: {
          '0%, 100%': { height: '8px' },
          '50%': { height: '26px' },
        },
      },
      animation: {
        'pulse-ring': 'pulseRing 1.6s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
        'sound-bar-1': 'soundBar 0.8s ease-in-out infinite',
        'sound-bar-2': 'soundBar 0.8s ease-in-out 0.15s infinite',
        'sound-bar-3': 'soundBar 0.8s ease-in-out 0.3s infinite',
        'sound-bar-4': 'soundBar 0.8s ease-in-out 0.45s infinite',
      },
    },
  },
  plugins: [],
};
