import { useLayoutEffect } from 'react'
import { contact } from '../contact'
import { copy } from '../i18n'
import { languages, pagePath, type RouteProps } from '../routes'

interface HeadProps extends RouteProps {
  origin: string
}

export function getPageHead({ lang, page, origin }: HeadProps) {
  const labels = copy[lang]
  const heading = page === 'home' ? labels.hero : labels.pages[page]
  const url = (language: RouteProps['lang']) => {
    const path = pagePath(language, page)
    const base = import.meta.env.BASE_URL
    return new URL(base === '/' ? path : `${base.slice(0, -1)}${path}/`, origin).href
  }

  return {
    title: `${heading} – ${contact.companyName}`,
    tags: [
      ['meta', { name: 'description', content: `${heading}. ${labels.description}` }],
      ['link', { rel: 'canonical', href: url(lang) }],
      ...[...languages, 'x-default' as const].map((language) => [
        'link',
        { rel: 'alternate', hrefLang: language, href: url(language === 'x-default' ? 'fi' : language) },
      ] as const),
    ] as const,
  }
}

export function Head({ lang, page }: RouteProps) {
  useLayoutEffect(() => {
    const { title, tags } = getPageHead({ lang, page, origin: window.location.origin })
    document.documentElement.lang = lang
    document.title = title
    document.head.querySelectorAll('[data-route-head]').forEach((tag) => tag.remove())

    for (const [name, attributes] of tags) {
      const tag = document.createElement(name)
      tag.setAttribute('data-route-head', '')
      for (const [attribute, value] of Object.entries(attributes)) {
        tag.setAttribute(attribute, value)
      }
      document.head.append(tag)
    }
  }, [lang, page])

  return null
}
