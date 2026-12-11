/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mat: '#ECE8E1',
        cream: '#FFFDF9',
        surface: '#FFFFFF',
        crimson: {
          DEFAULT: '#D62828',
          hover: '#B51D1D',
        },
        burgundy: {
          DEFAULT: '#5E0B0B',
          soft: '#7A1212',
        },
        blush: '#F7C5BE',
        goldBuckle: '#F3E1B6',
        starGold: '#E5A93C',
        pine: '#2B6E44',
        ink: '#1A1717',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Nunito"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        poster: '0 14px 36px -10px rgba(94, 11, 11, 0.22)',
        card: '0 6px 18px -6px rgba(26, 23, 23, 0.18)',
        'sticker-sm': '2px 2px 0px #5E0B0B',
        sticker: '4px 4px 0px #5E0B0B',
        'sticker-lg': '6px 6px 0px #5E0B0B',
      },
    },
  },
  plugins: [],
};
