import { copy } from '../i18n'
import type { LocaleProps } from '../routes'

const planUrl = `${import.meta.env.BASE_URL}omavalvontasuunnitelma.pdf`

export function Plan({ lang }: LocaleProps) {
  const { intro, view, download } = copy[lang]

  return (
    <div className="plan-content">
      <p>{intro}</p>
      <div className="plan-links">
        <a href={planUrl} hrefLang="fi">{view}</a>
        <a href={planUrl} hrefLang="fi" download>{download}</a>
      </div>
    </div>
  )
}
