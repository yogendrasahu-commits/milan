/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        milanly: {
          purple: '#26113D',
          pink: '#D81783',
          lavender: '#F5ECFA',
          white: '#FFFFFF',
          darkText: '#21152B',
          deep: '#150624',
          card: 'rgba(38, 17, 61, 0.85)',
          border: 'rgba(216, 23, 131, 0.3)',
        },
        burgundy: {
          50: '#FDF2F4',
          100: '#FBE6EA',
          200: '#F7C2CB',
          300: '#F195A5',
          400: '#E45875',
          500: '#C92B50',
          600: '#A81C3F',
          700: '#801B31',
          800: '#6B1728',
          900: '#4A0E1A',
          950: '#2E0810',
        },
        rose: {
          50: '#FFF1F4',
          100: '#FFE4E8',
          200: '#FECDD6',
          300: '#FDA4B6',
          400: '#FB7185',
          500: '#F43F5E',
          600: '#E15B7E',
          700: '#BE123C',
          800: '#9F1239',
          900: '#881337',
        },
        coral: {
          50: '#FFF5F4',
          100: '#FFE8E6',
          200: '#FFD5D1',
          300: '#FFB3AC',
          400: '#FF877A',
          500: '#FF6B6B',
          600: '#E84B4B',
          700: '#C43131',
          800: '#A12828',
          900: '#822424',
        },
        gold: {
          50: '#FDFBF2',
          100: '#FAF4DC',
          200: '#F4E7B3',
          300: '#ECD583',
          400: '#E2BE51',
          500: '#D4AF37',
          600: '#B89025',
          700: '#926F1B',
          800: '#77571A',
          900: '#644719',
        },
        ivory: {
          50: '#FCFBF9',
          100: '#FAF8F5',
          200: '#F5F2EB',
          300: '#ECE6D9',
          400: '#DDD4C1',
          500: '#C8BAA1',
        },
        darkbg: {
          50: '#231E27',
          100: '#1F1A23',
          200: '#1A161C',
          300: '#161218',
          400: '#121013',
          900: '#0C0A0D',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      keyframes: {
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.15)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      },
      animation: {
        heartbeat: 'heartbeat 1.5s ease-in-out infinite',
        shimmer: 'shimmer 2s infinite',
      }
    },
  },
  plugins: [],
}
