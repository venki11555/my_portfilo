import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages base path for venki11555/my_portfilo
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/my_portfilo/',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-gsap': ['gsap'],
          'vendor-three': ['three', '@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
