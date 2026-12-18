import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { contact } from '../contact'
import { copy, languageNames, type Page } from '../i18n'
import { pagePath, type RouteProps } from '../routes'
import { LanguageSwitcher } from './LanguageSwitcher'

const servicePages = ['services', 'payment', 'plan'] as const
const icons = {
  services: 'M12 20s-7-4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5-7 9-7 9Z',
  payment: 'M3 6h18v12H3zM3 10h18M7 14h4',
  plan: 'M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6',
  phone: 'M7 3H4c-2 0 0 8 4 12s12 6 12 4v-3l-5-2-2 2c-2-1-4-3-5-5l2-2z',
  email: 'M3 5h18v14H3zM3 6l9 7 9-7',
  address: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z',
  arrow: 'M6 18 18 6M8 6h10v10',
}

function NavIcon({ name }: { name: keyof typeof icons }) {
  return (
    <svg className="nav-icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  )
}

export function Header({ lang, page }: RouteProps) {
  const labels = copy[lang]
  const { key } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [panel, setPanel] = useState<'services' | 'language' | null>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const servicesButton = useRef<HTMLButtonElement>(null)
  const languageButton = useRef<HTMLButtonElement>(null)

  function close() {
    setMenuOpen(false)
    setPanel(null)
  }

  useLayoutEffect(close, [key])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1100px)')
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  function dismiss() {
    const trigger = menuOpen ? menuButton : panel === 'services' ? servicesButton : languageButton
    close()
    trigger.current?.focus()
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Escape' || (!menuOpen && !panel)) return
    event.preventDefault()
    if (menuOpen && panel) {
      const trigger = panel === 'services' ? servicesButton : languageButton
      setPanel(null)
      trigger.current?.focus()
      return
    }
    dismiss()
  }

  function follow(destination: Page) {
    if (page === destination && (menuOpen || panel)) dismiss()
    else close()
  }

  return (
    <>
      {(menuOpen || panel) && (
        <div className="nav-backdrop" data-dimmed={menuOpen || panel === 'services'} aria-hidden="true"
          onMouseDown={(event) => event.preventDefault()} onClick={dismiss} />
      )}
      <header className="site-header" onKeyDown={onKeyDown}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close()
        }}>
        <div className="shell header-top">
          <Link className="brand-link" aria-label={contact.companyName} to={pagePath(lang, 'home')}
            onClick={() => follow('home')}>
            <img src={`${import.meta.env.BASE_URL}brand.webp`} alt="" width={324} height={212} />
            <span>{contact.companyName}</span>
          </Link>
          <button ref={menuButton} className="menu-toggle" type="button" aria-label={labels.nav}
            aria-controls="primary-navigation" aria-expanded={menuOpen}
            onClick={() => menuOpen ? close() : setMenuOpen(true)}>
            <span className="menu-icon" aria-hidden="true" />
          </button>
          <nav id="primary-navigation" className="main-nav" data-open={menuOpen} aria-label={labels.nav}>
            <ul className="nav-list">
              <li>
                <Link className="nav-control" to={pagePath(lang, 'home')}
                  aria-current={page === 'home' ? 'page' : undefined} onClick={() => follow('home')}>
                  <span className="nav-label">{labels.pages.home}</span><NavIcon name="arrow" />
                </Link>
              </li>
              <li>
                <button ref={servicesButton} className="nav-control" type="button"
                  data-current={page === 'services' || page === 'plan'}
                  aria-controls="services-navigation" aria-expanded={panel === 'services'}
                  onClick={() => setPanel(panel === 'services' ? null : 'services')}>
                  <span className="nav-label">{labels.pages.services}</span><span className="nav-chevron" aria-hidden="true" />
                </button>
                <div id="services-navigation" className="services-panel" hidden={panel !== 'services'}>
                  <div className="shell services-columns">
                    <div>
                      <p className="nav-section-label">{labels.pages.services}</p>
                      <ul className="panel-list">
                        {servicePages.map((item) => (
                          <li key={item}>
                            <Link to={pagePath(lang, item)} aria-current={page === item ? 'page' : undefined}
                              onClick={() => follow(item)}>
                              <NavIcon name={item} />{labels.pages[item]}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="nav-contact-column">
                      <p className="nav-section-label">{labels.pages.contact}</p>
                      <ul className="panel-list">
                        <li><a href={contact.phoneHref} onClick={dismiss}><NavIcon name="phone" />
                          <span>{labels.phone}<small>{contact.phone}</small></span></a></li>
                        <li><a href={contact.emailHref} onClick={dismiss}><NavIcon name="email" />
                          <span>{labels.email}<small>{contact.email}</small></span></a></li>
                        <li><Link to={pagePath(lang, 'contact')} onClick={() => follow('contact')}><NavIcon name="address" />
                          <span>{labels.address}<small>{contact.address}</small></span></Link></li>
                      </ul>
                    </div>
                    <Link className="nav-feature" to={pagePath(lang, 'about')} onClick={() => follow('about')}>
                      <img src={`${import.meta.env.BASE_URL}photos/woodland.webp`} alt="" width={504} height={625} loading="lazy" />
                      <span>{labels.pages.about}<NavIcon name="arrow" /></span>
                    </Link>
                  </div>
                </div>
              </li>
              {(['about', 'payment'] as const).map((item) => (
                <li key={item}>
                  <Link className="nav-control" to={pagePath(lang, item)}
                    aria-current={page === item ? 'page' : undefined} onClick={() => follow(item)}>
                    <span className="nav-label">{labels.pages[item]}</span><NavIcon name="arrow" />
                  </Link>
                </li>
              ))}
              <li className="language-disclosure">
                <button ref={languageButton} className="nav-control language-toggle" type="button"
                  aria-controls="language-navigation" aria-expanded={panel === 'language'}
                  onClick={() => setPanel(panel === 'language' ? null : 'language')}>
                  <NavIcon name="globe" />
                  <span className="nav-label" lang={lang}>{languageNames[lang]}</span>
                  <span className="nav-chevron" aria-hidden="true" />
                </button>
                <LanguageSwitcher lang={lang} page={page} open={panel === 'language'}
                  onSelect={(language) => language === lang ? dismiss() : close()} />
              </li>
            </ul>
          </nav>
          <Link className="header-contact" to={pagePath(lang, 'contact')}
            aria-current={page === 'contact' ? 'page' : undefined} onClick={() => follow('contact')}>
            <span className="nav-label">{labels.pages.contact}</span><NavIcon name="arrow" />
          </Link>
        </div>
      </header>
    </>
  )
}
