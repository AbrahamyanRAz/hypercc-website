/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#0B3D2E',
        accent: '#00FF88'
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.25)'
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at 1px 1px, rgba(0,255,136,0.25) 1px, transparent 0)'
      }
    }
  },
  plugins: []
};
