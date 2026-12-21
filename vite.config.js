import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path matches the GitHub Pages repository name: devora-portfolio.
export default defineConfig({
  plugins: [react()],
  base: '/devora-portfolio/',
});
