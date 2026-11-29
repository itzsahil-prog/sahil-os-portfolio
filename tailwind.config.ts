import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'cyber-heading': ['Orbitron', 'system-ui', 'sans-serif'],
        'cyber-body': ['Rajdhani', 'system-ui', 'sans-serif'],
        'cyber-mono': ['Share Tech Mono', 'Consolas', 'monospace'],
      },
      fontSize: {
        'cyber-xs': ['0.75rem', { lineHeight: '1.2' }],
        'cyber-sm': ['0.875rem', { lineHeight: '1.3' }],
        'cyber-base': ['1rem', { lineHeight: '1.5' }],
        'cyber-lg': ['1.25rem', { lineHeight: '1.4' }],
        'cyber-xl': ['1.5rem', { lineHeight: '1.3' }],
        'cyber-2xl': ['2rem', { lineHeight: '1.2' }],
        'cyber-3xl': ['2.5rem', { lineHeight: '1.1' }],
        'cyber-4xl': ['3rem', { lineHeight: '1' }],
        'cyber-5xl': ['4rem', { lineHeight: '1' }],
      },
      colors: {
        'cyber-lime': '#39FF14',
        'cyber-blue': '#00d4ff',
        'cyber-magenta': '#ff00ff',
        'cyber-purple': '#9d00ff',
        'cyber-pink': '#ff10f0',
        'cyber-cyan': '#00ffff',
        'cyber-black': '#000000',
        'cyber-dark': '#0a0a0a',
        'cyber-charcoal': '#1a1a1a',
        'cyber-gray': '#2a2a2a',
        'cyber-gray-light': '#3a3a3a',
      },
      spacing: {
        'cyber-xs': '0.25rem',
        'cyber-sm': '0.5rem',
        'cyber-md': '1rem',
        'cyber-lg': '1.5rem',
        'cyber-xl': '2rem',
        'cyber-2xl': '3rem',
        'cyber-3xl': '4rem',
      },
      borderRadius: {
        'cyber-sm': '0.25rem',
        'cyber-md': '0.5rem',
        'cyber-lg': '0.75rem',
        'cyber-xl': '1rem',
        'cyber-pill': '9999px',
      },
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      animation: {
        'neon-flicker': 'neonFlicker 3s ease-in-out infinite',
        'neon-pulse': 'neonPulse 2s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
        'border-pulse': 'borderPulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
