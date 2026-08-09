import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        dashboard: resolve(__dirname, 'dashboard.html'),
        day12: resolve(__dirname, 'day12.html'),
        profile: resolve(__dirname, 'profile.html')
      }
    }
  }
});
