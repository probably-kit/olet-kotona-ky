import { Buffer } from 'node:buffer'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { URL } from 'node:url'

for (const language of ['fi', 'en', 'ru']) {
  const source = await readFile(new URL(`../content/about.${language}.txt`, import.meta.url))
  const locale = JSON.parse(await readFile(new URL(`../src/locales/${language}.json`, import.meta.url), 'utf8'))

  if (typeof locale.source !== 'string' || !source.equals(Buffer.from(locale.source, 'utf8'))) {
    throw new Error(`The ${language} locale does not match content/about.${language}.txt byte for byte.`)
  }
}

const plan = await readFile(new URL('../content/Omavalvontasuunnitelma Olet kotona Ky.docx.pdf', import.meta.url))
const planHash = createHash('sha256').update(plan).digest('hex')

if (planHash !== 'c3f77fe746fd5afc6d404aa2de282f8e58ac1c79564b1c9d11f6a459cded7a08') {
  throw new Error('The self-monitoring plan differs from the original PDF.')
}
