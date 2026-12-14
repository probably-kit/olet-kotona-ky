import { Fragment } from 'react'
import type { Lang } from '../i18n'

interface PassageProps {
  lang: Lang
  start: number
  end: number
  text: string
}

function renderEnglish(start: number, text: string) {
  return text.split(/(?<=\n)/u).map((line, index) => {
    switch (start + index) {
      case 20: {
        const [before, after] = line.split('*lähihoitaja*')
        return after === undefined
          ? line
          : <Fragment key={index}>{before}<em>lähihoitaja</em>{after}</Fragment>
      }
      case 29:
        return line.replaceAll('&quot;', '"')
      case 39:
        return line.replaceAll('&#39;', "'")
      case 73:
        return line.replace(/`(?=\r?\n?$)/u, '')
      default:
        return line
    }
  })
}

export function Passage({ lang, start, end, text }: PassageProps) {
  return (
    <p className="passage" data-passage-lang={lang} data-passage-start={start} data-passage-end={end}>
      {lang === 'en' ? renderEnglish(start, text) : text}
    </p>
  )
}
