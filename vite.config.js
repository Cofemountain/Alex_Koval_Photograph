import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Проксируем /api на локальный Express-сервер, чтобы в разработке не было CORS-ошибок
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
});

