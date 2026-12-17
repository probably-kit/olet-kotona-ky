import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { copy } from '../i18n'
import type { RouteProps } from '../routes'
import { Footer } from './Footer'
import { Header } from './Header'

interface LayoutProps extends RouteProps {
  children: ReactNode
}

export function Layout({ lang, page, children }: LayoutProps) {
  const mainRef = useRef<HTMLElement>(null)
  const previousRoute = useRef({ lang, page })

  useLayoutEffect(() => {
    const previous = previousRoute.current
    if (previous.lang === lang && previous.page === page) return

    previousRoute.current = { lang, page }
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [lang, page])

  return (
    <div className="site-layout" data-page={page}>
      <svg className="logo-filter" width="0" height="0" aria-hidden="true">
        <filter id="light-logo" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix"
            values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.46 -1.57 -.17 0 2.15" />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
      </svg>
      <a className="skip-link" href="#main-content">{copy[lang].skip}</a>
      <Header lang={lang} page={page} />
      <main className="site-main" id="main-content" ref={mainRef} tabIndex={-1}>
        {children}
      </main>
      <Footer lang={lang} page={page} />
    </div>
  )
}
