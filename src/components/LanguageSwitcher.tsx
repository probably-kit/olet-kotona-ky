import { Link } from 'react-router'
import { copy, languageNames } from '../i18n'
import { languages, pagePath, type RouteProps } from '../routes'

type LanguageSwitcherProps = RouteProps

export function LanguageSwitcher({ lang, page }: LanguageSwitcherProps) {
  return (
    <nav className="language-nav" aria-label={copy[lang].language}>
      <ul className="link-list">
        {languages.map((language) => (
          <li key={language}>
            <Link
              to={pagePath(language, page)}
              lang={language}
              hrefLang={language}
              aria-current={lang === language ? 'page' : undefined}
            >
              {languageNames[language]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
