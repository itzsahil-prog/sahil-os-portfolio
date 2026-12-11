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
      
      
      hmr: process.env.DISABLE_HMR !== 'true',
    },
    build: {
      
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
          
          manualChunks: {
            
            'react-vendor': ['react', 'react-dom'],
            
            'firebase-vendor': [
              'firebase/app',
              'firebase/firestore',
              'firebase/auth'
            ],
            
            'motion-vendor': ['motion'],
            
            'zustand-vendor': ['zustand'],
            
            'icons-vendor': ['lucide-react'],
            
            'markdown-vendor': [
              'react-markdown',
              'rehype-raw',
              'rehype-sanitize',
              'remark-gfm'
            ],
            
            'charts-vendor': ['recharts'],
          },
        },
      },
      
      chunkSizeWarningLimit: 1000,
    },
  };
});
