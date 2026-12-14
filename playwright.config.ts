import { defineConfig } from '@playwright/test'
import { platform } from 'node:process'

const port = 4173

export default defineConfig({
  testDir: './tests',
  workers: 2,
  use: {
    baseURL: 'http://localhost:4173',
    channel: platform === 'win32' ? 'msedge' : undefined,
  },
  webServer: {
    command: `npm run build && npm run preview -- --host localhost --port ${port} --strictPort`,
    url: `http://localhost:${port}`,
  },
})
