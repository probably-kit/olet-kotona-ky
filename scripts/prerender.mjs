import { mkdir, readFile, writeFile } from 'node:fs/promises'
import process from 'node:process'
import { URL } from 'node:url'
import { createElement, Fragment } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer, loadEnv } from 'vite'

const dist = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', dist), 'utf8')
const env = loadEnv('production', process.cwd(), 'VITE_')
const site = new URL(env.VITE_SITE_ORIGIN ?? 'http://localhost:4173')
if (!['http:', 'https:'].includes(site.protocol) || site.href !== `${site.origin}/`) {
  throw new Error('VITE_SITE_ORIGIN must be an HTTP(S) origin without a path, query, or fragment.')
}

const server = await createServer({
  mode: 'production',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false, watch: null },
})
try {
  const { getPageHead } = await server.ssrLoadModule('/src/components/Head.tsx')
  const { languages, pages, pagePath } = await server.ssrLoadModule('/src/routes.ts')

  for (const lang of languages) {
    for (const page of pages) {
      const { title, tags } = getPageHead({ lang, page, origin: site.origin })
      const head = renderToStaticMarkup(createElement(Fragment, null,
        createElement('title', null, title),
        ...tags.map(([name, attributes]) => createElement(name, { ...attributes, 'data-route-head': '' })),
      ))
      const html = template.replace('<html lang="fi">', `<html lang="${lang}">`)
        .replace('<title>Olet kotona Ky</title>', () => head)
      const directory = new URL(`.${pagePath(lang, page)}/`, dist)
      await mkdir(directory, { recursive: true })
      await writeFile(new URL('index.html', directory), html)
    }
  }
} finally {
  await server.close()
}
