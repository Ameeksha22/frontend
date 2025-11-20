import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // anything starting with /api will be forwarded to Express
      '/api': 'http://localhost:5000',
    },
  },
})
