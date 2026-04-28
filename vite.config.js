import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/tandem-user/',
  build: {
    chunkSizeWarningLimit: 100000000,
  },
})
