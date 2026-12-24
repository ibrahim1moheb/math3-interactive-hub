import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base './' ensures GitHub Pages works cleanly under any repo name
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          katex: ['katex'],
        },
      },
    },
  },
});
