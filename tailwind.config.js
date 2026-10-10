/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#090a0d',
        surface: {
          DEFAULT: '#111318',
          hover: '#161922',
          border: 'rgba(255, 255, 255, 0.08)',
          card: '#0f1117'
        },
        primary: {
          DEFAULT: '#ff542e',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#161922',
          foreground: '#f4f4f6',
        },
        destructive: {
          DEFAULT: '#ef4444',
          foreground: '#ffffff',
        },
        muted: {
          DEFAULT: '#1a1d26',
          foreground: '#8e93a0',
        },
        border: 'rgba(255, 255, 255, 0.08)',
        input: 'rgba(255, 255, 255, 0.12)',
        ring: '#ff542e',
        accent: {
          DEFAULT: '#ff542e', // Sophisticated editorial terracotta / vermilion accent
          hover: '#ff6b47',
          light: '#ff8a6e',
          glow: 'rgba(255, 84, 46, 0.15)',
          foreground: '#ffffff',
        },
        editorial: {
          light: '#f4f4f6',
          muted: '#8e93a0',
          dim: '#4f5462',
          border: 'rgba(255, 255, 255, 0.07)'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        widest: '.2em',
        ultra: '.28em',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
