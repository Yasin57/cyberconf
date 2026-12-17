import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // proxy : en développement, /api est redirigé vers l'API Docker
    proxy: { '/api': { target: 'http://localhost:4555', rewrite: (p) => p.replace(/^\/api/, '') } },
  },
})
