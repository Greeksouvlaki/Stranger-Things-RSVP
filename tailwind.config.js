/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'stranger-red': '#E50914',
        'stranger-crimson': '#8B0000',
        'stranger-glow': '#FF1744',
        'stranger-dark-red': '#4A0000',
        'stranger-neon': '#FF073A',
        'stranger-blue': '#1E90FF',
        'stranger-purple': '#6B5B95',
        'stranger-electric': '#00FFFF',
        'stranger-black': '#0A0A0A',
        'stranger-charcoal': '#1A1A1A',
        'stranger-dark': '#0D0D0D',
        'hawkins-paper': '#D4C5A9',
        'hawkins-ink': '#2B2B2B',
      },
      fontFamily: {
        'benguiat': ['ITC Benguiat', 'Georgia', 'serif'],
        'digital': ['ITC Benguiat', 'Georgia', 'monospace'],
        'retro': ['ITC Benguiat', 'Georgia', 'serif'],
        'body': ['ITC Benguiat', 'Georgia', 'serif'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'flicker': 'flicker 0.15s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
        'noise': 'noise 0.5s steps(10) infinite',
        'float': 'float 6s ease-in-out infinite',
        'tendril': 'tendril 10s ease-in-out infinite',
        'static': 'static 0.5s steps(10) infinite',
        'glow-pulse': 'glowPulse 1.5s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { 
            boxShadow: '0 0 20px #E50914, 0 0 40px #E50914, 0 0 60px #E50914',
            borderColor: '#E50914'
          },
          '50%': { 
            boxShadow: '0 0 30px #FF1744, 0 0 60px #FF1744, 0 0 90px #FF1744',
            borderColor: '#FF1744'
          },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        noise: {
          '0%, 100%': { backgroundPosition: '0 0' },
          '10%': { backgroundPosition: '-5% -10%' },
          '20%': { backgroundPosition: '-15% 5%' },
          '30%': { backgroundPosition: '7% -25%' },
          '40%': { backgroundPosition: '-5% 25%' },
          '50%': { backgroundPosition: '-15% 10%' },
          '60%': { backgroundPosition: '15% 0%' },
          '70%': { backgroundPosition: '0% 15%' },
          '80%': { backgroundPosition: '3% 35%' },
          '90%': { backgroundPosition: '-10% 10%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        tendril: {
          '0%, 100%': { 
            opacity: '0.3',
            transform: 'scale(1) rotate(0deg)'
          },
          '50%': { 
            opacity: '0.6',
            transform: 'scale(1.1) rotate(5deg)'
          },
        },
        static: {
          '0%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-2px, 2px)' },
          '20%': { transform: 'translate(2px, -2px)' },
          '30%': { transform: 'translate(-2px, -2px)' },
          '40%': { transform: 'translate(2px, 2px)' },
          '50%': { transform: 'translate(-2px, 2px)' },
          '60%': { transform: 'translate(2px, -2px)' },
          '70%': { transform: 'translate(-2px, -2px)' },
          '80%': { transform: 'translate(2px, 2px)' },
          '90%': { transform: 'translate(-2px, 2px)' },
          '100%': { transform: 'translate(0, 0)' },
        },
        glowPulse: {
          '0%, 100%': { 
            textShadow: '0 0 10px #E50914, 0 0 20px #E50914, 0 0 30px #E50914'
          },
          '50%': { 
            textShadow: '0 0 20px #FF1744, 0 0 40px #FF1744, 0 0 60px #FF1744'
          },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      boxShadow: {
        'neon-red': '0 0 10px #E50914, 0 0 20px #E50914, 0 0 30px #E50914, 0 0 40px #E50914',
        'neon-red-intense': '0 0 20px #FF1744, 0 0 40px #FF1744, 0 0 60px #FF1744, 0 0 80px #FF1744',
        'inner-glow': 'inset 0 0 20px rgba(229, 9, 20, 0.5)',
      },
      dropShadow: {
        'glow': '0 0 10px rgba(229, 9, 20, 0.8)',
        'glow-lg': '0 0 20px rgba(229, 9, 20, 0.8)',
      },
    },
  },
  plugins: [],
}

