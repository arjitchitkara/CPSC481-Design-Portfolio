import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Send /api/... requests to the Flask server (server/app.py).
    proxy: {
      '/api': 'http://127.0.0.1:5001',
    },
  },
})
