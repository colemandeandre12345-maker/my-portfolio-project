import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    open: true,
    // template/ holds design reference images only; watching it crashed the server while files were being copied in
    watch: { ignored: ['**/template/**'] },
  },
})
