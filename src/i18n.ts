import { en } from './locales/en.ui'
import { fi } from './locales/fi.ui'
import { ru } from './locales/ru.ui'

export type Lang = 'fi' | 'en' | 'ru'
export type Page = 'home' | 'about' | 'services' | 'payment' | 'plan' | 'contact'

export interface Copy {
  pages: Record<Page, string>
  hero: string
  skip: string
  nav: string
  language: string
  call: string
  phone: string
  email: string
  address: string
  id: string
  intro: string
  view: string
  download: string
  description: string
}

export const copy = { fi, en, ru } satisfies Record<Lang, Copy>
export const languageNames = { fi: 'Suomi', en: 'English', ru: 'Русский' } satisfies Record<Lang, string>
