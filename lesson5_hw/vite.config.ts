import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite'
import { resolve } from 'node:path'
import { createApi } from './server/api.ts'

// https://vite.dev/guide/api-plugin.html#configureserver
function attachApi(server: ViteDevServer | PreviewServer) {
  const api = createApi(resolve(server.config.root, 'server/articles.json'))
  server.middlewares.use((req, res, next) => {
    if (/^\/v1(?:[/?]|$)/.test(req.url ?? '')) {
      return api(req, res)
    }
    next()
  })
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'posts-api',
      configureServer: attachApi,
      configurePreviewServer: attachApi,
    },
  ],
})
