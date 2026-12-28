import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [react()],
  // Nessun file incorporato come data: la CSP del sito (font-src 'self') bloccherebbe i caratteri piccoli.
  build: { assetsInlineLimit: 0 },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
