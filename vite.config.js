import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base will be set via env var during GitHub Pages build
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE || '/',
})
