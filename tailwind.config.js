/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Custom Andtube red/pink palette
        andtube: {
          velvet: '#9F3D44',
          glossy: '#C75C6C',
          wine: '#B76E79',
          crimson: '#D16A72',
          blush: '#E6A4A4',
          cream: '#F6EEE9',
          pearl: '#F4E7E1',
          burgundy: '#7F3B46',
        },
      },
      fontFamily: {
        sans: ['Satoshi', 'General Sans', 'system-ui', 'sans-serif'],
        display: ['Clash Display', 'Cabinet Grotesk', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 90deg at 50% 50%, var(--tw-gradient-stops))',
        'glass-effect': 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), transparent)',
      },
      boxShadow: {
        'glow-red': '0 0 30px rgba(239, 68, 68, 0.3)',
        'glow-red-lg': '0 0 60px rgba(239, 68, 68, 0.4)',
        'glow-pink': '0 0 30px rgba(236, 72, 153, 0.3)',
        'glow-pink-lg': '0 0 60px rgba(236, 72, 153, 0.4)',
      },
      animation: {
        'shimmer': 'shimmer 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 30px rgba(239, 68, 68, 0.3)' },
          '50%': { boxShadow: '0 0 60px rgba(239, 68, 68, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
