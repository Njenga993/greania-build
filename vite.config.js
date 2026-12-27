import { copyFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves 404.html for unknown paths. Making it a copy of the app
// lets /about, /services and the rest open directly and survive a refresh.
const pagesFallback = {
  name: 'pages-fallback',
  apply: 'build',
  closeBundle: () => copyFileSync('build/index.html', 'build/404.html'),
}

export default defineConfig({
  plugins: [react(), pagesFallback],
  // Change to '/' when the site moves to greaniabuild.co.ke
  base: '/greania-build/',
  build: {
    outDir: 'build'
  }
})
