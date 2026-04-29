/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FDF6EE',
          dark: '#F5EAD8',
          darker: '#EDD9C0',
        },
        brand: {
          dark: '#1A1208',
          accent: '#E84B2C',
          amber: '#F5A623',
          green: '#2ECC71',
          admin: '#2C7A4B',
          'admin-dark': '#1A5C34',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'slide-in': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px) rotate(-3deg)' },
          '50%': { transform: 'translateY(-12px) rotate(-3deg)' },
        },
        'float-sm': {
          '0%, 100%': { transform: 'translateY(0px) rotate(2deg)' },
          '50%': { transform: 'translateY(-8px) rotate(2deg)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        'slide-in': 'slide-in 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fade-in 0.4s ease-out',
        'float': 'float 3.5s ease-in-out infinite',
        'float-sm': 'float-sm 2.8s ease-in-out infinite',
        'pulse-dot': 'pulse-dot 1.5s ease-in-out infinite',
        'scale-in': 'scale-in 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(26,18,8,0.08)',
        'card-hover': '0 8px 40px rgba(26,18,8,0.14)',
        'float': '0 20px 60px rgba(26,18,8,0.14)',
        'modal': '0 24px 80px rgba(26,18,8,0.2)',
      },
    },
  },
  plugins: [],
}
