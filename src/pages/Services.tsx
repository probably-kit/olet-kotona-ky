import { Link } from 'react-router'
import { Passage } from '../components/Passage'
import { ServiceList } from '../components/ServiceList'
import { copy } from '../i18n'
import { passages } from '../passages'
import { pagePath, type LocaleProps } from '../routes'

export function Services({ lang }: LocaleProps) {
  return (
    <>
      <ServiceList lang={lang} overview={false} />
      <Passage lang={lang} {...passages[lang].planReference} />
      <Link className="service-plan-link" to={pagePath(lang, 'plan')}>
        <span className="nav-label">{copy[lang].pages.plan}</span>
      </Link>
      <div className="service-photos">
        <img className="page-photo" src={`${import.meta.env.BASE_URL}photos/woodland.webp`} alt="" width={504} height={625} loading="lazy" />
        <img className="page-photo" src={`${import.meta.env.BASE_URL}photos/baking.webp`} alt="" width={833} height={625} loading="lazy" />
        <img className="page-photo" src={`${import.meta.env.BASE_URL}photos/lakeside.webp`} alt="" width={480} height={632} loading="lazy" />
      </div>
    </>
  )
}
