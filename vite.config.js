import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' гарантирует корректные пути к ассетам на GitHub Pages и локально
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
