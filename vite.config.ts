import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { readRoute } from './src/routes'

const planFile = 'omavalvontasuunnitelma.pdf'
const planSource = fileURLToPath(new URL('./content/Omavalvontasuunnitelma Olet kotona Ky.docx.pdf', import.meta.url))

function selfMonitoringPlan(isBuild: boolean): Plugin {
  return {
    name: 'self-monitoring-plan',
    async configureServer(server) {
      const bytes = await readFile(planSource)
      server.middlewares.use((request, response, next) => {
        if (request.url?.split('?')[0] !== `/${planFile}` ||
            (request.method !== 'GET' && request.method !== 'HEAD')) {
          next()
          return
        }

        response.setHeader('Content-Type', 'application/pdf')
        response.setHeader('Content-Length', bytes.length)
        response.end(request.method === 'HEAD' ? undefined : bytes)
      })
    },
    async buildStart() {
      if (!isBuild) return
      this.addWatchFile(planSource)
      this.emitFile({ type: 'asset', fileName: planFile, source: await readFile(planSource) })
    },
  }
}

export default defineConfig(({ command, mode }) => ({
  base: loadEnv(mode, process.cwd(), 'VITE_').VITE_BASE_PATH || '/',
  plugins: [
    react(),
    selfMonitoringPlan(command === 'build'),
    {
      name: 'localized-preview',
      configurePreviewServer(server) {
        server.middlewares.use((request, _response, next) => {
          const url = request.url ?? ''
          const path = url.split('?')[0]
          const base = server.config.base.slice(0, -1)
          if (path.startsWith(`${base}/`) && !path.endsWith('/') && readRoute(path.slice(base.length))) {
            request.url = `${path}/${url.slice(path.length)}`
          }
          next()
        })
      },
    },
  ],
  optimizeDeps: { entries: ['index.html'] },
}))
