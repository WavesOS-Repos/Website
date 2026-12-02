import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: true,
    allowedHosts: ['wavesos.org', 'www.wavesos.org', '.wavesos.org'],
  },
  preview: {
    host: true,
    allowedHosts: ['wavesos.org', 'www.wavesos.org', '.wavesos.org'],
  },
});
