import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from https://teixeira1221.github.io/developer-portfolio/ (and Vercel)
export default defineConfig({
  plugins: [react()],
  base: './', // relative paths: works on GitHub Pages and on Vercel
})
