import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use repo path for GitHub Pages, relative for local preview
const base = process.env.GITHUB_PAGES === 'true'
  ? '/miguide-xiaomi-product-helper/'
  : './'

export default defineConfig({
  base,
  plugins: [react()],
})
