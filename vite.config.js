import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Runs the Vercel-style functions in /api inside the Vite dev/preview server, so
// `npm run dev` gives the full app locally with no Vercel account or CLI.
function localApi() {
  const attach = (server, load) => {
    Object.assign(process.env, { ...loadEnv(server.config.mode, process.cwd(), ''), ...process.env })
    server.middlewares.use(async (req, res, next) => {
      if (!req.url?.startsWith('/api/')) return next()
      const name = req.url.slice(5).split('?')[0].replace(/\/$/, '')
      if (!/^[a-z-]+$/.test(name)) return next()
      try {
        const mod = await load(`/api/${name}.js`)
        await mod.default(req, res)
      } catch (e) {
        const missing = /Failed to load url|Cannot find module|ERR_MODULE_NOT_FOUND/.test(String(e?.message))
        res.statusCode = missing ? 404 : 500
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: missing ? 'Not found' : 'Server error' }))
        if (!missing) console.error(e)
      }
    })
  }
  return {
    name: 'local-api',
    configureServer(server) {
      attach(server, (p) => server.ssrLoadModule(p))
    },
    configurePreviewServer(server) {
      attach(server, (p) => import(/* @vite-ignore */ new URL(`.${p}`, `file://${process.cwd().replace(/\\/g, '/')}/`).href))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApi()],
  base: '/',
})
