import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
    build: {
      // Performance optimization
      target: 'esnext',
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
      },
      rollupOptions: {
        output: {
          // Manual chunks for better code splitting
          manualChunks: {
            // React core
            'react-vendor': ['react', 'react-dom'],
            // Firebase
            'firebase-vendor': [
              'firebase/app',
              'firebase/firestore',
              'firebase/auth'
            ],
            // Motion animation library
            'motion-vendor': ['motion'],
            // State management
            'zustand-vendor': ['zustand'],
            // Icons
            'icons-vendor': ['lucide-react'],
          },
        },
      },
      // Chunk size warnings
      chunkSizeWarningLimit: 1000,
    },
  };
});
