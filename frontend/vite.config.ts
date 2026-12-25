import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Demo enquiries handled by Node.js email service
      '/api/v1/enquiries': {
        target: 'http://localhost:3002',
        changeOrigin: true,
      },
      // All other API calls go to Spring Boot
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
