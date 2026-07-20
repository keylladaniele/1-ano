/**
 * tailwind.config.ts
 * Configuração do Tailwind CSS com tokens de design customizados
 * Paleta "Piquenique Romântico Geek"
 */

import type { Config } from 'tailwindcss';

const config: Config = {
  // Habilita dark mode por classe (caso queira adicionar no futuro)
  darkMode: ['class'],

  // Caminhos para todos os arquivos que usam classes Tailwind
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx}',
  ],

  theme: {
    extend: {
      // ==========================================
      // PALETA DE CORES CUSTOMIZADA
      // "Piquenique Romântico Geek"
      // ==========================================
      colors: {
        picnic: {
          cream: '#FFFBF0',
          sky: '#E0F2FE',
          grass: '#DCFCE7',
          pink: '#FCE7F3',
          lavender: '#E0E7FF',
          text: '#4B5563',
          accent: '#BE185D'
        },
        // Azul céu pastel
        sky: {
          pastel: '#bfdbfe',
          light: '#dbeafe',
          DEFAULT: '#93c5fd',
          deep: '#60a5fa',
        },
        // Verde grama suave
        grass: {
          pastel: '#bbf7d0',
          light: '#d1fae5',
          DEFAULT: '#6ee7b7',
          deep: '#34d399',
        },
        // Rosa claro
        blush: {
          pastel: '#fce7f3',
          light: '#fbcfe8',
          DEFAULT: '#f9a8d4',
          deep: '#f472b6',
        },
        // Lavanda
        lavender: {
          pastel: '#e9d5ff',
          light: '#ddd6fe',
          DEFAULT: '#c4b5fd',
          deep: '#a78bfa',
        },
        // Tons creme
        cream: {
          50: '#fef9f0',
          100: '#fef3c7',
          200: '#fde68a',
          DEFAULT: '#fef9f0',
        },
      },

      // ==========================================
      // FONTES
      // ==========================================
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Nunito"', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        heading: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },

      // ==========================================
      // GRADIENTES
      // ==========================================
      backgroundImage: {
        'gradient-romantic':
          'linear-gradient(135deg, #e9d5ff, #fce7f3, #bfdbfe)',
        'gradient-sunset':
          'linear-gradient(to right, #f97316, #ec4899, #a78bfa)',
        'gradient-nature':
          'linear-gradient(135deg, #bbf7d0, #bfdbfe, #e9d5ff)',
      },

      // ==========================================
      // ANIMAÇÕES CUSTOMIZADAS
      // ==========================================
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.04)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-10px)' },
          '75%': { transform: 'translateX(10px)' },
        },
        'confetti-fall': {
          '0%': { transform: 'translateY(-100px) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        shake: 'shake 0.5s ease-in-out',
        'confetti-fall': 'confetti-fall 2s ease-out forwards',
      },

      // ==========================================
      // BORDAS E SOMBRAS
      // ==========================================
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        romantic: '0 10px 40px rgba(167, 139, 250, 0.15)',
        'card-hover': '0 20px 60px rgba(168, 85, 247, 0.2)',
        glow: '0 0 20px rgba(236, 72, 153, 0.4)',
      },

      // ==========================================
      // ESPAÇAMENTO EXTRA
      // ==========================================
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '112': '28rem',
        '128': '32rem',
      },
    },
  },

  plugins: [
    // Plugin para line-clamp (truncar texto)
    require('@tailwindcss/line-clamp'),
  ],
};

export default config;
