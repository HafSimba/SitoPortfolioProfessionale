import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
// NOTE: vite-plugin-pwa 1.x is not yet compatible with Vite 7.
// PWA manifest is served as a static file from /public/manifest.json.
// Service worker can be added once the plugin supports Vite 7.
export default defineConfig({
  plugins: [
    react(),
  ],
})
