import { Passage } from '../components/Passage'
import { passages } from '../passages'
import type { LocaleProps } from '../routes'

export function About({ lang }: LocaleProps) {
  return passages[lang].about.map((passage) => <Passage key={passage.start} lang={lang} {...passage} />)
}
