import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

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

export default defineConfig(({ command }) => ({
  plugins: [react(), selfMonitoringPlan(command === 'build')],
  optimizeDeps: { entries: ['index.html'] },
}))
