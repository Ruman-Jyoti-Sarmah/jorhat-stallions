/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pitch: {
          950: '#04140D',
          900: '#0A2419',
          800: '#0F3624',
          700: '#154A31',
          600: '#1C5F3E',
          500: '#227449',
        },
        stallion: {
          400: '#6FE39B',
          500: '#3FC97C',
          600: '#26A85F',
          700: '#1B8B4C',
        },
        gamosa: {
          500: '#B23A2F',
          600: '#96302A',
        },
        gold: {
          300: '#E9CE83',
          400: '#D4AF37',
          500: '#B8932C',
        },
        cream: '#F3EFE3',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      backgroundImage: {
        'field-lines': "repeating-linear-gradient(0deg, rgba(63,201,124,0.06) 0px, rgba(63,201,124,0.06) 1px, transparent 1px, transparent 64px)",
        'tea-texture': "radial-gradient(circle at 20% 20%, rgba(63,201,124,0.08), transparent 45%), radial-gradient(circle at 80% 60%, rgba(212,175,55,0.06), transparent 40%)",
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(63,201,124,0.45)',
        card: '0 20px 40px -20px rgba(0,0,0,0.6)',
      },
      letterSpacing: {
        widest2: '0.25em',
      },
    },
  },
  plugins: [],
}
