import { Link } from 'react-router'
import { copy, languageNames, type Lang } from '../i18n'
import { languages, pagePath, type RouteProps } from '../routes'

interface LanguageSwitcherProps extends RouteProps {
  open: boolean
  onSelect: (language: Lang) => void
}

export function LanguageSwitcher({ lang, page, open, onSelect }: LanguageSwitcherProps) {
  return (
    <div id="language-navigation" className="language-panel" hidden={!open}>
      <ul className="panel-list" aria-label={copy[lang].language}>
        {languages.map((language) => (
          <li key={language}>
            <Link to={pagePath(language, page)} lang={language} hrefLang={language}
              aria-current={lang === language ? 'true' : undefined} onClick={() => onSelect(language)}>
              <span className="nav-label">{languageNames[language]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
