import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: './index.html',
        autoplayPolicy: './autoplay_policy_detection.html',
      },
    },
  },
});
