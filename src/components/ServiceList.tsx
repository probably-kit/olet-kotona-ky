import type { Lang } from '../i18n'
import { passages } from '../passages'
import { Passage } from './Passage'

interface ServiceListProps {
  lang: Lang
  overview: boolean
}

export function ServiceList({ lang, overview }: ServiceListProps) {
  const { serviceLead, serviceItems } = passages[lang]
  const items = overview ? serviceItems.slice(0, 1) : serviceItems

  return (
    <>
      <Passage lang={lang} {...serviceLead} />
      <ul className="service-list">
        {items.map((item) => (
          <li key={item.start}><Passage lang={lang} {...item} /></li>
        ))}
      </ul>
    </>
  )
}
