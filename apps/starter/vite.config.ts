import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// `base` is set for production builds so the app works under the
// GitHub Pages project path (https://<user>.github.io/wideset-screens/).
// Dev keeps base '/' so the local dev server URL is unaffected.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/wideset-screens/' : '/',
  plugins: [react(), tailwindcss()],
}))
