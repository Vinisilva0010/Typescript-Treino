/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Dark Punk Theme Colors
        'dark-bg': '#0f0f23',
        'dark-surface': '#1a1a2e',
        'dark-border': '#16213e',
        'neon-purple': '#8b5cf6',
        'neon-blue': '#06b6d4',
        'neon-green': '#10b981',
        'neon-pink': '#ec4899',
        'glow-purple': '#a855f7',
        'glow-blue': '#0891b2',
        'glow-green': '#059669',
      },
      fontFamily: {
        'cyber': ['JetBrains Mono', 'monospace'],
        'futura': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-neon': 'pulse-neon 1.5s ease-in-out infinite',
        'slide-in': 'slide-in 0.3s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
      },
      keyframes: {
        glow: {
          '0%': { 
            boxShadow: '0 0 5px #8b5cf6, 0 0 10px #8b5cf6, 0 0 15px #8b5cf6',
          },
          '100%': { 
            boxShadow: '0 0 10px #8b5cf6, 0 0 20px #8b5cf6, 0 0 30px #8b5cf6',
          },
        },
        'pulse-neon': {
          '0%, 100%': { 
            opacity: '1',
            textShadow: '0 0 5px currentColor, 0 0 10px currentColor',
          },
          '50%': { 
            opacity: '0.8',
            textShadow: '0 0 10px currentColor, 0 0 20px currentColor',
          },
        },
        'slide-in': {
          '0%': { 
            transform: 'translateX(-100%)',
            opacity: '0',
          },
          '100%': { 
            transform: 'translateX(0)',
            opacity: '1',
          },
        },
        'fade-in': {
          '0%': { 
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': { 
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'cyber-grid': 'linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}
