import { Link } from 'react-router'
import { CallLink } from '../components/CallLink'
import { Passage } from '../components/Passage'
import { ServiceList } from '../components/ServiceList'
import { copy } from '../i18n'
import { passages } from '../passages'
import { pagePath, type LocaleProps } from '../routes'

export function Home({ lang }: LocaleProps) {
  const labels = copy[lang]

  return (
    <>
      <div className="home-hero">
        <div>
          <h1>{labels.hero}</h1>
          <Passage lang={lang} {...passages[lang].objective} />
          <CallLink lang={lang} />
        </div>
        <img className="home-house" src="/house.webp" alt="" width={800} height={387} loading="lazy" />
      </div>
      <div className="home-overview">
        <ServiceList lang={lang} overview />
        <Link className="home-services-link" to={pagePath(lang, 'services')}>
          {labels.pages.services}
        </Link>
      </div>
    </>
  )
}
