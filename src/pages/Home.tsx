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
        <h1>{labels.hero}</h1>
        <img
          className="page-photo home-photo"
          src={`${import.meta.env.BASE_URL}photos/kitchen.webp`}
          alt=""
          width={1080}
          height={1080}
          fetchPriority="high"
        />
        <div className="home-intro">
          <Passage lang={lang} {...passages[lang].objective} />
          <CallLink lang={lang} />
        </div>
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
