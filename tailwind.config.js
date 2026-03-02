/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,vue}"],
  theme: {
    screens: {
      'xs': '320px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1440px',
    },
    container: {
      center: true,
      padding: '2rem',
    },
    extend: {
      colors: {
        'vcawarm': {
          '50': '#FAFAF9',
          '100': '#F5F5F4',
          '200': '#E7E5E4',
          '300': '#D6D3D1',
          '400': '#A8A29E',
          '500': '#78716C',
          '600': '#57534E',
          '700': '#44403C',
          '800': '#292524',
          '900': '#1C1917',
          '950': '#0C0A09',
        },
        'brand': {
          'yellow': '#FBBF24',
          'orange': '#F97316',
          'accent': '#F59E0B',
          'accent-hover': '#D97706',
        },
        'primary': {
          '50': '#fffbeb',
          '100': '#fef3c7',
          '200': '#fde68a',
          '300': '#fcd34d',
          '400': '#fbbf24',
          '500': '#f59e0b',
          '600': '#d97706',
          '700': '#b45309',
          '800': '#92400e',
          '900': '#78350f',
          '950': '#451a03',
        },
        'sports': {
          'primary': '#1c1917', // Warm Stone 900
          'secondary': '#f59e0b', // Amber 500
          'accent': '#f97316', // Orange 500
          'success': '#10b981', // Emerald 500
          'danger': '#ef4444', // Red 500
          'warning': '#fbbf24', // Amber 400
          'info': '#0ea5e9', // Sky 500
          'neutral': '#fafaf9', // Stone 50
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['Oswald', 'ui-sans-serif', 'system-ui'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
