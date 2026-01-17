/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      },
      backgroundImage: {
        'clear-day': 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)',
        'clear-night': 'linear-gradient(135deg, #2d3436 0%, #636e72 100%)',
        'rain': 'linear-gradient(135deg, #636e72 0%, #2d3436 100%)',
        'snow': 'linear-gradient(135deg, #ddd6fe 0%, #a78bfa 100%)',
        'clouds': 'linear-gradient(135deg, #b2bec3 0%, #636e72 100%)',
        'storm': 'linear-gradient(135deg, #2d3436 0%, #636e72 100%)',
      }
    },
  },
  plugins: [],
}