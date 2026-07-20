/**
 * vite.config.ts
 * Configuração do Vite para o projeto
 * Inclui aliases de path e configurações de build
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],

  // Aliases para imports mais limpos
  // Ex: import { Button } from '@/components/ui/button'
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@data': path.resolve(__dirname, './src/data'),
      '@types': path.resolve(__dirname, './src/types'),
      '@contexts': path.resolve(__dirname, './src/contexts'),
    },
  },

  // Configurações do servidor de desenvolvimento
  server: {
    port: 3000,
    open: true, // Abre o navegador automaticamente
  },

  // Configurações de build para produção
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        // Chunks separados para melhor caching
        manualChunks: {
          vendor: ['react', 'react-dom'],
          animations: ['framer-motion'],
          ui: ['lucide-react'],
        },
      },
    },
  },
});
