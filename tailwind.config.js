/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '420px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px'
    },
    extend: {
      colors: {
        brand: {
          DEFAULT: '#7DD13F',
          light: '#9CE65A',
          dark: '#5BA82A',
          glow: '#A8FF6C'
        },
        ink: {
          950: '#050B03',
          900: '#0A1606',
          800: '#0F1F09',
          700: '#142B0C',
          600: '#1A3810',
          500: '#234812'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif']
      },
      fontSize: {
        'fluid-h1': 'clamp(2.5rem, 7vw, 5.5rem)',
        'fluid-h2': 'clamp(2rem, 5vw, 3.75rem)',
        'fluid-h3': 'clamp(1.5rem, 3vw, 2.25rem)'
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'marquee': 'marquee 40s linear infinite',
        'marquee-reverse': 'marquee 40s linear infinite reverse',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' }
        }
      },
      boxShadow: {
        'glow-brand': '0 0 60px -10px rgba(125,209,63,0.5)',
        'glow-brand-lg': '0 20px 80px -20px rgba(125,209,63,0.6)'
      }
    }
  },
  plugins: []
}
