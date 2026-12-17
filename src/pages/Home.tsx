import { Link } from 'react-router'
import { CallLink } from '../components/CallLink'
import { Passage } from '../components/Passage'
import { ServiceList } from '../components/ServiceList'
import { contact } from '../contact'
import { copy } from '../i18n'
import { passages } from '../passages'
import { pagePath, type LocaleProps } from '../routes'

export function Home({ lang }: LocaleProps) {
  const labels = copy[lang]
  const placeStart = labels.hero.lastIndexOf(' ') + 1
  const titleLead = labels.hero.slice(0, placeStart)
  const titlePlace = labels.hero.slice(placeStart)

  return (
    <>
      <section className="home-hero">
        <img
          className="home-photo"
          src={`${import.meta.env.BASE_URL}photos/window.webp`}
          alt=""
          width={1672}
          height={941}
          fetchPriority="high"
        />
        <div className="shell hero-content">
          <h1>{titleLead}<em>{titlePlace}</em></h1>
          <div className="hero-bottom">
            <div className="hero-actions">
              <CallLink lang={lang} />
              <Link className="home-services-link" to={pagePath(lang, 'services')}>
                {labels.pages.services}
              </Link>
            </div>
            <div className="hero-details">
              <Link className="hero-address" to={pagePath(lang, 'contact')}>{contact.address}</Link>
              <a className="hero-email" href={contact.emailHref}>{contact.email}</a>
            </div>
          </div>
        </div>
      </section>
      <section className="shell home-overview">
        <div>
          <p className="section-label">{contact.companyName}</p>
          <Passage lang={lang} {...passages[lang].objective} />
          <ServiceList lang={lang} overview />
        </div>
        <div className="editorial-photo">
          <img className="page-photo" src={`${import.meta.env.BASE_URL}photos/kitchen.webp`}
            alt="" width={1080} height={1080} loading="lazy" />
        </div>
      </section>
      <section className="home-resources">
        <div className="shell">
          <div className="resources-intro">
            <p className="section-label">{contact.companyName}</p>
            <h2>{titleLead}<em>{titlePlace}</em></h2>
          </div>
          <ol className="resource-links">
            {(['about', 'payment', 'plan'] as const).map((page, index) => (
              <li key={page}>
                <Link to={pagePath(lang, page)}>
                  <span className="resource-number" aria-hidden="true">0{index + 1}</span>
                  <span>{labels.pages[page]} <span aria-hidden="true">↗</span></span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
