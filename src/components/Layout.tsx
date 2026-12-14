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
    <div className="site-layout">
      <a className="skip-link" href="#main-content">{copy[lang].skip}</a>
      <Header lang={lang} page={page} />
      <main className="shell site-main" id="main-content" ref={mainRef} tabIndex={-1}>
        {children}
      </main>
      <Footer lang={lang} page={page} />
    </div>
  )
}
