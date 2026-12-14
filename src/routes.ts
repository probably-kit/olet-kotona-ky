import type { Lang, Page } from './i18n'

export const languages: readonly Lang[] = ['fi', 'en', 'ru']
export const pages: readonly Page[] = ['home', 'about', 'services', 'payment', 'plan', 'contact']

export const pageSuffix = {
  home: '',
  about: '/about',
  services: '/services',
  payment: '/payment',
  plan: '/omavalvonta',
  contact: '/contact',
} satisfies Record<Page, string>

export interface RouteProps {
  lang: Lang
  page: Page
}

export interface LocaleProps {
  lang: Lang
}

export function isLanguage(value: string | null | undefined): value is Lang {
  return value === 'fi' || value === 'en' || value === 'ru'
}

export function pagePath(lang: Lang, page: Page): string {
  return `/${lang}${pageSuffix[page]}`
}

export function readRoute(pathname: string): RouteProps | undefined {
  const path = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  const [, lang] = path.split('/')
  if (!isLanguage(lang)) return undefined

  const page = pages.find((candidate) => pagePath(lang, candidate) === path)
  if (page === undefined) return undefined

  return { lang, page }
}

export function redirectPath(pathname: string, preferredLang: Lang): string {
  const [, lang] = pathname.split('/')
  if (pathname === '/') return pagePath(preferredLang, 'home')
  return pagePath(isLanguage(lang) ? lang : 'fi', 'home')
}
