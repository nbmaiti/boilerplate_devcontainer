import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // needed for docker
    port: 3000,
    proxy: {
      '/items': {
        target: 'http://backend:8181',
        changeOrigin: true,
        secure: false,
      },
    },
  }
})
