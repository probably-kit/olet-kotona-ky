import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { copy, languageNames } from '../src/i18n'
import { languages, pagePath, pages } from '../src/routes'

const pdfPath = '/omavalvontasuunnitelma.pdf'

for (const lang of languages) {
  for (const route of pages) {
    const path = pagePath(lang, route)
    const labels = copy[lang]
    const heading = route === 'home' ? labels.hero : labels.pages[route]
    const title = `${heading} – Olet kotona Ky`

    test(`${path} serves localized metadata and fits mobile and desktop`, async ({ page, request }) => {
      const response = await request.get(path)
      expect(response.ok()).toBe(true)
      const html = await response.text()
      expect(html).toContain(`<html lang="${lang}">`)
      expect(html).toContain(`<title>${title}</title>`)
      expect(html).toContain(`name="description" content="${heading}. ${labels.description}"`)

      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/u)?.[1] ?? ''
      expect(new URL(canonical).pathname).toBe(path)
      for (const alternate of [...languages, 'x-default'] as const) {
        const href = new URL(pagePath(alternate === 'x-default' ? 'fi' : alternate, route), canonical)
        expect(html).toContain(`rel="alternate" hrefLang="${alternate}" href="${href.href}"`)
      }

      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
      await expect(page).toHaveTitle(title)
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', page.url())
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(4)

      for (const width of [320, 390, 400, 768, 1100, 1280]) {
        await page.setViewportSize({ width, height: 900 })
        if (width === 320) {
          await page.getByRole('button', { name: labels.nav }).click()
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
        if (width !== 320 && width !== 1280) continue
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .analyze()
        expect(violations).toEqual([])
      }
    })
  }
}

test('English About paragraphs fill mobile lines without source line breaks', async ({ page }) => {
  await page.setViewportSize({ width: 448, height: 900 })
  await page.goto('/en/about')
  await page.addStyleTag({ content: 'main .passage { font-size: 22.5px }' })

  const paragraph = page.locator('main .passage').first()
  await expect(paragraph).toBeVisible()
  await expect(paragraph).toHaveCSS('white-space', 'normal')
  expect(await paragraph.textContent()).not.toMatch(/[\r\n]/u)

  const lines = await paragraph.evaluate((element) => {
    const wordsByLine = new Map<number, string[]>()
    const nodes = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
    const range = document.createRange()
    for (let node = nodes.nextNode(); node; node = nodes.nextNode()) {
      for (const word of (node.textContent ?? '').matchAll(/\S+/gu)) {
        range.setStart(node, word.index)
        range.setEnd(node, word.index + word[0].length)
        const top = range.getBoundingClientRect().top
        const words = wordsByLine.get(top) ?? []
        words.push(word[0])
        wordsByLine.set(top, words)
      }
    }
    return Array.from(wordsByLine.values(), (words) => words.join(' '))
  })
  expect(lines.length).toBeGreaterThan(1)
  expect(lines.slice(0, -1)).not.toContain('and')
})

test('loads the supplied photos with the expected dimensions and decorative text alternatives', async ({ page }) => {
  const photosByPage = {
    '': ['closeup-support-hands', 'kitchen'],
    '/about': ['outdoor-portrait'],
    '/services': ['woodland', 'baking', 'lakeside'],
    '/contact': ['house-decor'],
  }

  for (const [suffix, names] of Object.entries(photosByPage)) {
    await page.goto(`/en${suffix}`)
    const photos = page.locator('main img')
    await expect(photos).toHaveCount(names.length)
    for (const [index, name] of names.entries()) {
      const photo = photos.nth(index)
      await expect(photo).toHaveAttribute('src', `/photos/${name}.webp`)
      await expect(photo).toHaveAttribute('alt', '')
      await photo.scrollIntoViewIfNeeded()
      const { width, height } = await photo.evaluate(async (image) => {
        if (!(image instanceof HTMLImageElement)) throw new TypeError('Expected an image element')
        await image.decode()
        return { width: image.naturalWidth, height: image.naturalHeight }
      })
      await expect(photo).toHaveAttribute('width', String(width))
      await expect(photo).toHaveAttribute('height', String(height))
    }
  }
})

test('opens the mobile menu by keyboard, restores focus, and closes on navigation', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/en')

  const menu = page.getByRole('button', { name: copy.en.nav })
  const navigation = page.getByRole('navigation', { name: copy.en.nav })
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await expect(navigation).toBeHidden()
  await expect(page.locator('.home-photo')).toHaveCSS('animation-name', 'none')
  await menu.focus()
  await page.keyboard.press('Enter')
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await expect(navigation).toBeVisible()
  await expect(navigation).toHaveCSS('animation-name', 'none')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  await navigation.getByRole('link', { name: copy.en.pages.about }).focus()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(navigation).toBeHidden()

  await page.keyboard.press('Space')
  await navigation.getByRole('link', { name: copy.en.pages.about }).click()
  await expect(page).toHaveURL(/\/en\/about$/u)
  await expect(page.getByRole('main')).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await menu.click()
  const services = navigation.getByRole('button', { name: copy.en.pages.services })
  await services.click()
  await expect(services).toHaveAttribute('aria-expanded', 'true')
  await expect(navigation.getByRole('link', { name: copy.en.pages.plan })).toBeVisible()
  const language = navigation.getByRole('button', { name: languageNames.en })
  await language.click()
  await expect(services).toHaveAttribute('aria-expanded', 'false')
  await expect(navigation.getByRole('link', { name: languageNames.ru })).toBeVisible()
  await menu.click()
  await menu.click()
  await page.goBack()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await expect(navigation).toBeHidden()
})

test('opens the desktop services panel and clears overlays when the layout changes', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 800 })
  await page.goto('/en')
  const services = page.getByRole('button', { name: copy.en.pages.services })
  const panel = page.locator('#services-navigation')
  const backdrop = page.locator('.nav-backdrop')
  await services.click()
  await expect(panel).toBeVisible()
  await expect(services).toHaveAttribute('aria-expanded', 'true')
  await expect(panel.getByRole('link', { name: /040 724 0126/u })).toHaveAttribute('href', 'tel:+358407240126')
  await panel.getByRole('link', { name: copy.en.pages.plan }).focus()
  await page.keyboard.press('Escape')
  await expect(services).toBeFocused()
  await expect(panel).toBeHidden()

  await services.click()
  await backdrop.click({ position: { x: 10, y: 700 } })
  await expect(backdrop).toBeHidden()
  await expect(services).toBeFocused()
  await services.click()
  await page.getByRole('main').focus()
  await expect(panel).toBeHidden()

  await services.click()
  await page.setViewportSize({ width: 390, height: 800 })
  await expect(backdrop).toBeHidden()
  const menu = page.getByRole('button', { name: copy.en.nav })
  await menu.click()
  await expect(backdrop).toBeVisible()
  await page.setViewportSize({ width: 1200, height: 800 })
  await expect(backdrop).toBeHidden()
  await services.click()
  await panel.getByRole('link', { name: copy.en.pages.plan }).click()
  await expect(page).toHaveURL(/\/en\/omavalvonta$/u)
  await expect(panel).toBeHidden()
})

test('switches language in place, remembers it, and gives direct URLs precedence', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveURL(/\/fi$/u)
  await page.goto('/fi/payment')
  await page.getByRole('button', { name: languageNames.fi }).click()
  await page.getByRole('link', { name: languageNames.en, exact: true }).click()
  await expect(page).toHaveURL(/\/en\/payment$/u)
  await expect(page).toHaveTitle(`${copy.en.pages.payment} – Olet kotona Ky`)
  await expect(page.getByRole('main')).toBeFocused()
  await page.goto('/')
  await expect(page).toHaveURL(/\/en$/u)
  await page.goto('/ru/contact')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(copy.ru.pages.contact)
  await page.goto('/')
  await expect(page).toHaveURL(/\/ru$/u)
})

test('supports the keyboard and respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/en')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: copy.en.skip })
  await expect(skip).toBeFocused()
  await expect(skip).toHaveCSS('outline-width', '3px')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: `${copy.en.call} 040 724 0126` })).toBeFocused()
  expect(await page.evaluate(() => document.getAnimations().filter(
    ({ playState }) => playState === 'running',
  ).length)).toBe(0)
  expect(await page.locator('html').evaluate((element) => getComputedStyle(element).scrollBehavior)).toBe('auto')
})

test('offers the original Finnish PDF and a phone CTA', async ({ page, request }) => {
  const original = await readFile(new URL('../content/Omavalvontasuunnitelma Olet kotona Ky.docx.pdf', import.meta.url))
  const response = await request.get(pdfPath)
  expect(response.ok()).toBe(true)
  expect(response.headers()['content-type']).toContain('application/pdf')
  expect(await response.body()).toEqual(original)

  for (const lang of languages) {
    await page.goto(pagePath(lang, 'home'))
    await expect(page.getByRole('link', { name: `${copy[lang].call} 040 724 0126` }))
      .toHaveAttribute('href', 'tel:+358407240126')
    await page.goto(pagePath(lang, 'plan'))
    await expect(page.getByRole('link', { name: copy[lang].view })).toHaveAttribute('href', pdfPath)
    await expect(page.getByRole('link', { name: copy[lang].download })).toHaveAttribute('href', pdfPath)
  }
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('link', { name: copy.ru.download }).click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toBe('omavalvontasuunnitelma.pdf')
  const downloadedFile = await download.path()
  expect(await readFile(downloadedFile)).toEqual(original)
})
