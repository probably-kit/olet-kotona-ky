import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { contact } from '../contact'
import { copy } from '../i18n'
import { pagePath, pages, type RouteProps } from '../routes'
import { LanguageSwitcher } from './LanguageSwitcher'

type HeaderProps = RouteProps

export function Header({ lang, page }: HeaderProps) {
  const labels = copy[lang]
  const { key } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    setMenuOpen(false)
  }, [key])

  function closeOnEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && menuOpen && menuButton.current?.offsetWidth) {
      event.preventDefault()
      setMenuOpen(false)
      menuButton.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <div className="shell">
        <div className="header-top">
          <Link className="brand-link" to={pagePath(lang, 'home')}>
            <img src={`${import.meta.env.BASE_URL}brand.webp`} alt="" width={324} height={212} />
            {contact.companyName}
          </Link>
          <button
            ref={menuButton}
            className="menu-toggle"
            type="button"
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="menu-icon" aria-hidden="true" />
            {labels.nav}
          </button>
          <LanguageSwitcher lang={lang} page={page} />
        </div>
        <nav id="primary-navigation" className="main-nav" data-open={menuOpen} aria-label={labels.nav}>
          <ul className="link-list">
            {pages.map((item) => (
              <li key={item}>
                <Link
                  to={pagePath(lang, item)}
                  aria-current={page === item ? 'page' : undefined}
                  onClick={() => {
                    if (menuOpen && page === item && menuButton.current?.offsetWidth) {
                      menuButton.current.focus()
                    }
                    setMenuOpen(false)
                  }}
                >
                  {labels.pages[item]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
