import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
  ],
  build: {
    target: 'es2020',            // modern browsers — smaller output, no legacy polyfills
    chunkSizeWarningLimit: 1000, // Three.js is ~900 KB by design; suppress noise
    rollupOptions: {
      output: {
        manualChunks: {
          // Heavy 3D stack — loaded only when canvas mounts
          'three-vendor': ['three', '@react-three/fiber', 'simplex-noise'],
          // Animation library
          'framer-vendor': ['framer-motion'],
          // Routing
          'router-vendor': ['react-router-dom'],
          // i18n (translations JSON are already split per locale)
          'i18n-vendor': ['i18next', 'react-i18next'],
          // Markdown renderer (used only in AIChat)
          'markdown-vendor': ['react-markdown'],
        },
      },
    },
  },
})
