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
        {copy[lang].pages.plan}
      </Link>
    </>
  )
}
