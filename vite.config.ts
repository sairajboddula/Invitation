import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this project at https://<user>.github.io/Invitation/,
// so production builds use that base path. Override with BASE_PATH if the
// site is ever hosted elsewhere (e.g. BASE_PATH=/ for a custom domain).
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? process.env.BASE_PATH ?? '/Invitation/' : '/',
  plugins: [react()],
  server: { port: 5173, host: true },
  // Allow the temporary public tunnel (cloudflared quick tunnel) to reach the preview server.
  preview: { port: 4173, host: true, allowedHosts: ['.trycloudflare.com'] },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['gsap', 'framer-motion', 'lenis'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
}));
