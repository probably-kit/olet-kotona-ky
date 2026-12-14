import { Passage } from '../components/Passage'
import { passages } from '../passages'
import type { LocaleProps } from '../routes'

export function About({ lang }: LocaleProps) {
  const [first, ...rest] = passages[lang].about

  return (
    <>
      <Passage lang={lang} {...first} />
      <img
        className="page-photo about-photo"
        src={`${import.meta.env.BASE_URL}photos/outdoor-portrait.webp`}
        alt=""
        width={469}
        height={625}
        loading="lazy"
      />
      {rest.map((passage) => <Passage key={passage.start} lang={lang} {...passage} />)}
    </>
  )
}
