/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'Space Grotesk'", "sans-serif"],
      },
      colors: {
        // Vibrant neon palette
        primary: {
          50: '#f0f0ff',
          100: '#e6e6ff',
          300: '#b3b3ff',
          400: '#9999ff',
          500: '#7f00ff', // Vibrant purple
          600: '#6d00e6',
          700: '#5500cc',
          800: '#3d008c',
          900: '#2a005c',
        },
        secondary: {
          300: '#ff00ff',
          400: '#ff00ff',
          500: '#ff00cc', // Vibrant magenta/pink
          600: '#ff0099',
          700: '#cc007d',
        },
        tertiary: {
          300: '#00ffff',
          400: '#00ffff',
          500: '#00ccff', // Vibrant cyan
          600: '#0099ff',
        },
        accent: {
          400: '#ffaa00',
          500: '#ff8800', // Vibrant orange
          600: '#ff6600',
        },
        success: '#00ff66', // Vibrant lime
        warning: '#ffaa00', // Vibrant orange  
        error: '#ff0033', // Vibrant red
        danger: '#ff0033',
        info: '#00ffff', // Vibrant cyan
        //Dark backgrounds
        dark: {
          50: '#f5f5f5',
          100: '#e8e8e8',
          900: '#0a0e27',
          950: '#050812',
        },
      },
      backgroundColor: {
        glass: 'rgba(15, 0, 50, 0.85)',
        darkbg: '#0a0e27',
        'darkbg-card': '#1a1f4d',
      },
      borderColor: {
        light: 'rgba(255, 255, 255, 0.1)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(127, 0, 255, 0.5)',
        'glow-pink': '0 0 40px rgba(255, 0, 204, 0.4)',
        'glow-cyan': '0 0 40px rgba(0, 255, 255, 0.3)',
      },
      backgroundImage: {
        'gradient-vibrant': 'linear-gradient(135deg, #7f00ff 0%, #ff00cc 50%, #00ffff 100%)',
        'gradient-glow': 'radial-gradient(ellipse at center, rgba(127,0,255,0.3) 0%, rgba(255,0,204,0.2) 35%, transparent 70%)',
      },
    },
  },
  plugins: [],
};
