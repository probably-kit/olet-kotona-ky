import assert from 'node:assert/strict'
import { Buffer } from 'node:buffer'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { URL } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { createServer } from 'vite'

const languages = ['fi', 'en', 'ru']
const sources = new Map()
for (const language of languages) {
  const source = await readFile(new URL(`../content/about.${language}.txt`, import.meta.url))
  const locale = JSON.parse(await readFile(new URL(`../src/locales/${language}.json`, import.meta.url), 'utf8'))

  if (typeof locale.source !== 'string' || !source.equals(Buffer.from(locale.source, 'utf8'))) {
    throw new Error(`The ${language} locale does not match content/about.${language}.txt byte for byte.`)
  }
  sources.set(language, source)
}

const plan = await readFile(new URL('../content/Omavalvontasuunnitelma Olet kotona Ky.docx.pdf', import.meta.url))
const planHash = createHash('sha256').update(plan).digest('hex')

if (planHash !== 'c3f77fe746fd5afc6d404aa2de282f8e58ac1c79564b1c9d11f6a459cded7a08') {
  throw new Error('The self-monitoring plan differs from the original PDF.')
}

if (existsSync(new URL('../dist/index.html', import.meta.url))) {
  const builtPlan = await readFile(new URL('../dist/omavalvontasuunnitelma.pdf', import.meta.url))
  assert(plan.equals(builtPlan), 'The built self-monitoring plan differs from the original PDF.')
}

function assertPassages(language, source, slices) {
  const lines = source.toString('utf8').match(/[^\n]*\n|[^\n]+/gu)
  let next = 1
  for (const { start, end, text } of slices) {
    assert(start === next && Number.isInteger(end) && end >= start && end <= lines.length,
      `${language} source ranges must be contiguous and in order at line ${next}`)
    assert(text === lines.slice(start - 1, end).join(''),
      `${language} source text differs at lines ${start}–${end}`)
    next = end + 1
  }
  assert(next === lines.length + 1 && source.equals(Buffer.from(slices.map(({ text }) => text).join(''), 'utf8')),
    `${language} source ranges must cover the original file byte for byte`)
}

function escapeHtml(text) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' }
  return text.replace(/[&<>"']/gu, (char) => entities[char])
}

function assertRenderedPassages(path, main, language, source, slices) {
  const lines = source.toString('utf8').match(/[^\n]*\n|[^\n]+/gu).map(escapeHtml)
  if (language === 'en') {
    lines[19] = lines[19].replace('*lähihoitaja*', '<em>lähihoitaja</em>')
    lines[28] = lines[28].replaceAll('&amp;quot;', '&quot;')
    lines[38] = lines[38].replace('&amp;#39;', '&#x27;')
    lines[72] = lines[72].replace('`', '')
  }
  if (language === 'fi') {
    lines[18] = lines[18].replace('muistisairauksien', 'muistisairaiden')
    lines[19] = lines[19].replace('perus itsehoitoa', 'perusitsehoitoa')
    lines[25] = lines[25].replace('säpsähtää', 'säpsähdä')
    lines[26] = lines[26].replace('aamutoimiin', 'aamutoimia')
    lines[27] = lines[27].replace('häntä', 'hänet')
    lines[28] = lines[28].replace('jonka leikkasin', 'jonka hiukset leikkasin')
    lines[35] = lines[35].replace('suuri', 'suurta')
    lines[36] = lines[36].replace(/tältä\r?\n$/u, 'tältäkin alalta')
    lines[37] = lines[37].replace(/^alalta kin\./u, '.')
    lines[51] = lines[51].replace('kevyt ja perusteellinen', 'kevyt tai perusteellinen')
  }
  if (language === 'ru') {
    lines[11] = lines[11].replace(/санитарно-\r?\n$/u, 'санитарно-')
    lines[38] = lines[38].replace(
      /Или, когда подстриженный тобой\r?\n$/u,
      'Или, когда подстриженный мной вчера жилец с радостью сообщает мне сегодня, что вчера приходила его дочь и подстригла его.',
    )
    lines[39] = ''
    lines[40] = ''
    lines[41] = lines[41].replace(/^вчера и подстригла его\./u, '')
  }

  const rendered = [...main.matchAll(/<p class="passage" data-passage-lang="(\w+)" data-passage-start="(\d+)" data-passage-end="(\d+)">(.*?)<\/p>/gsu)]
  assert.equal(rendered.length, slices.length, `${path} passage count`)
  for (const [index, { start, end }] of slices.entries()) {
    assert.deepEqual(rendered[index].slice(1), [
      language, String(start), String(end),
      lines.slice(start - 1, end).join('').replace(/[^\S\r\n]*(?:\r?\n[^\S\r\n]*)+/gu, ' ').trim(),
    ], `${path} rendered lines ${start}–${end}`)
  }
}

const documentation = await readFile(new URL('../PLAN.md', import.meta.url), 'utf8')
const approvedCopy = documentation.split('## Site-authored strings')[1].split('## Visual direction')[0]
const rows = [...approvedCopy.matchAll(/^\| (?!Key |---)([\w.]+) \| (.+) \| (.+) \| (.+) \|$/gmu)]

const server = await createServer({
  mode: 'production',
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false, watch: null },
})
try {
  const { copy, languageNames } = await server.ssrLoadModule('/src/i18n.ts')
  const { passages } = await server.ssrLoadModule('/src/passages.ts')
  const { App } = await server.ssrLoadModule('/src/App.tsx')
  const renderMain = (path) => {
    const markup = renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [path] }, createElement(App)))
    return markup.match(/<main\b[^>]*>(.*?)<\/main>/su)?.[1] ?? ''
  }
  assert.deepEqual(languageNames, { fi: 'Suomi', en: 'English', ru: 'Русский' })
  for (const [index, language] of languages.entries()) {
    const actualCopy = { ...copy[language] }
    delete actualCopy.pages
    for (const [page, label] of Object.entries(copy[language].pages)) {
      actualCopy[`pages.${page}`] = label
    }
    assert.deepEqual(actualCopy, Object.fromEntries(rows.map((row) => [row[1], row[index + 2]])))

    const pdfMain = renderMain(`/${language}/omavalvonta`)
    const { intro, view, download } = copy[language]
    assert(pdfMain.includes(`<p>${intro}</p>`))
    const pdfPath = `${server.config.base}omavalvontasuunnitelma.pdf`
    assert(pdfMain.includes(`<a href="${pdfPath}" hrefLang="fi">${view}</a>`))
    assert(pdfMain.includes(`<a href="${pdfPath}" hrefLang="fi" download="">${download}</a>`))

    const contactMain = renderMain(`/${language}/contact`)
    for (const [label, value] of [
      [copy[language].phone, '<a href="tel:+358407240126">040 724 0126</a>'],
      [copy[language].email, '<a href="mailto:pippuriirina@gmail.com">pippuriirina@gmail.com</a>'],
      [copy[language].address, 'Larumonkatu 16, 38700 Kankaanpää'],
      [copy[language].id, '3668813-4'],
    ]) {
      assert(contactMain.includes(`<dt>${label}</dt><dd>${value}</dd>`))
    }

    const { about, serviceLead, serviceItems, planReference, payment, objective } = passages[language]
    const slices = [...about, serviceLead, ...serviceItems, planReference, payment, objective]
    const source = sources.get(language)
    assertPassages(language, source, slices)

    const aboutPath = `/${language}/about`
    const paymentPath = `/${language}/payment`
    const servicesPath = `/${language}/services`
    const homePath = `/${language}`
    const homeMain = renderMain(homePath)
    assertRenderedPassages(homePath, homeMain, language, source, [objective, serviceLead, serviceItems[0]])
    assert.deepEqual([...homeMain.matchAll(/<h1>(.*?)<\/h1>/gu)].map((match) => match[1].replace(/<\/?em>/gu, '')),
      [escapeHtml(copy[language].hero)], `${homePath} hero heading`)
    assert(homeMain.includes(`<a class="call-link" href="tel:+358407240126">${escapeHtml(copy[language].call)} 040 724 0126</a>`),
      `${homePath} phone CTA`)
    const homeServices = homeMain.match(/<a class="home-services-link" href="([^"]+)"[^>]*>(.*?)<\/a>/u)
    assert.deepEqual(homeServices?.slice(1), [servicesPath, escapeHtml(copy[language].pages.services)],
      `${homePath} services link`)
    assertRenderedPassages(aboutPath, renderMain(aboutPath), language, source, about)
    assertRenderedPassages(paymentPath, renderMain(paymentPath), language, source, [payment, objective])
    const servicesMain = renderMain(servicesPath)
    assertRenderedPassages(servicesPath, servicesMain, language, source, [serviceLead, ...serviceItems, planReference])
    const serviceList = servicesMain.match(/<ul class="service-list">(.*?)<\/ul>/su)?.[1] ?? ''
    assert.equal([...serviceList.matchAll(/<li><p class="passage"/gu)].length, 10, `${servicesPath} service item count`)
    const planLink = servicesMain.match(/<a class="service-plan-link" href="([^"]+)"[^>]*><span class="nav-label">(.*?)<\/span><\/a>/u)
    assert.deepEqual(planLink?.slice(1), [`/${language}/omavalvonta`, escapeHtml(copy[language].pages.plan)])

    const [first, second, ...rest] = slices
    const altered = { ...first, text: `X${first.text.slice(1)}` }
    assert.throws(() => assertPassages(language, source, [altered, second, ...rest]), /source text differs/u)
    assert.throws(() => assertPassages(language, source, [second, first, ...rest]), /must be contiguous/u)
  }
} finally {
  await server.close()
}
