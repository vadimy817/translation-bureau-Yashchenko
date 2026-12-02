import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' щоб збірка працювала і на GitHub Pages, і просто з папки dist
export default defineConfig({
  plugins: [react()],
  base: './',
});
