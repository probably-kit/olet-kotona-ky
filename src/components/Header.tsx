import { Link } from 'react-router'
import { contact } from '../contact'
import { copy } from '../i18n'
import { pagePath, pages, type RouteProps } from '../routes'
import { LanguageSwitcher } from './LanguageSwitcher'

type HeaderProps = RouteProps

export function Header({ lang, page }: HeaderProps) {
  const labels = copy[lang]

  return (
    <header className="site-header">
      <div className="shell">
        <div className="header-top">
          <Link className="brand-link" to={pagePath(lang, 'home')}>
            <img src={`${import.meta.env.BASE_URL}brand.webp`} alt="" width={324} height={212} />
            {contact.companyName}
          </Link>
          <LanguageSwitcher lang={lang} page={page} />
        </div>
        <nav className="main-nav" aria-label={labels.nav}>
          <ul className="link-list">
            {pages.map((item) => (
              <li key={item}>
                <Link
                  to={pagePath(lang, item)}
                  aria-current={page === item ? 'page' : undefined}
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
