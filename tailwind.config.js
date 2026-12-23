/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        matte: '#151515',
        charcoal: '#242424',
        gold: {
          DEFAULT: '#D6B56D',
          luxury: '#C6A15B',
          light: '#E5D2A0',
          dark: '#9E7D3B',
        },
        ivory: '#FAF9F6',
        beige: '#F3EDE3',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        nav: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -15px rgba(21, 21, 21, 0.22)',
        gold: '0 10px 30px -10px rgba(214, 181, 109, 0.45)',
        card: '0 8px 30px rgba(0, 0, 0, 0.06)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(120deg, #C6A15B 0%, #E5D2A0 50%, #D6B56D 100%)',
        'dark-radial': 'radial-gradient(circle at 75% 15%, #2D261A 0%, #151515 62%)',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-120%) skewX(-22deg)' },
          '100%': { transform: 'translateX(220%) skewX(-22deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        particleDrift: {
          '0%': { opacity: '0', transform: 'translateY(14px) scale(0.8)' },
          '50%': { opacity: '0.75' },
          '100%': { opacity: '0', transform: 'translateY(-36px) scale(1.1)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.6s ease-in-out forwards',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
        particleDrift: 'particleDrift 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
