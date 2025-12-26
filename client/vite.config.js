import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,  // 👈 this makes Vite accessible on your network
    port: 5173,
  },
});
