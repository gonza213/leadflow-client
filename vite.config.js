import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'

// Slugs del blog leídos de src/content/blog/meta.json → así un post nuevo se pre-renderiza solo
const blogMeta = JSON.parse(readFileSync(fileURLToPath(new URL('./src/content/blog/meta.json', import.meta.url)), 'utf-8'))
const blogRoutes = blogMeta.posts.map(p => `/blog/${p.slug}`)

export default defineConfig({
  // El CSS sale como archivo enlazado en el <head>: así las páginas pre-renderizadas
  // se ven con estilos antes de que cargue el JavaScript
  plugins: [
    vue()
  ],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  },
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    includedRoutes(paths) {
      // Pre-renderizar todas las rutas públicas + el blog (índice y cada artículo)
      const publicRoutes = ['/landing', '/login', '/register', '/privacy', '/terms', '/refund', '/payment-success', '/blog']
      const staticPublic = paths.filter(p => publicRoutes.includes(p))
      // /blog/:slug es dinámica: no aparece en `paths`, la agregamos a mano
      return [...new Set([...staticPublic, ...blogRoutes])]
    }
  }
})
