import { Passage } from '../components/Passage'
import { passages } from '../passages'
import type { LocaleProps } from '../routes'

export function Payment({ lang }: LocaleProps) {
  const { payment, objective } = passages[lang]

  return (
    <>
      <Passage lang={lang} {...payment} />
      <Passage lang={lang} {...objective} />
    </>
  )
}
