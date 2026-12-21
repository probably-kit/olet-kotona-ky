import { Fragment } from 'react'
import type { Lang } from '../i18n'

interface PassageProps {
  lang: Lang
  start: number
  end: number
  text: string
}

function renderEnglish(start: number, text: string) {
  const lines = text.split(/\r?\n/u)
    .map((line, index) => ({ number: start + index, text: line.trim() }))
    .filter((line) => line.text.length > 0)

  return lines.map(({ number, text: lineText }, index) => {
    const line = index === 0 ? lineText : ` ${lineText}`
    switch (number) {
      case 20: {
        const [before, after] = line.split('*lähihoitaja*')
        return after === undefined
          ? line
          : <Fragment key={number}>{before}<em>lähihoitaja</em>{after}</Fragment>
      }
      case 29:
        return line.replaceAll('&quot;', '"')
      case 39:
        return line.replaceAll('&#39;', "'")
      case 73:
        return line.replace(/`$/u, '')
      default:
        return line
    }
  })
}

function renderFinnish(start: number, text: string) {
  switch (start) {
    case 18:
      return text.replace('muistisairauksien', 'muistisairaiden').replace('perus itsehoitoa', 'perusitsehoitoa')
    case 25:
      return text.replace('säpsähtää', 'säpsähdä').replace('aamutoimiin', 'aamutoimia')
        .replace('peitellyt häntä', 'peitellyt hänet').replace('jonka leikkasin', 'jonka hiukset leikkasin')
    case 35:
      return text.replace('suuri kokemusta', 'suurta kokemusta').replace(/tältä\r?\nalalta kin/u, 'tältäkin alalta')
    case 52:
      return text.replace('kevyt ja perusteellinen', 'kevyt tai perusteellinen')
    default:
      return text
  }
}

function renderRussian(start: number, text: string) {
  switch (start) {
    case 10:
      return text.replace(/санитарно-\r?\nгигиенических/u, 'санитарно-гигиенических')
    case 35:
      return text.replace(
        /Или, когда подстриженный тобой\r?\n\r?\nвчера жилец с радостью сообщает тебе сегодня, что это его дочь приходила\r?\nвчера и подстригла его\./u,
        'Или, когда подстриженный мной вчера жилец с радостью сообщает мне сегодня, что вчера приходила его дочь и подстригла его.',
      )
    default:
      return text
  }
}

function renderPassage(lang: Lang, start: number, text: string) {
  if (lang === 'en') return renderEnglish(start, text)

  const corrected = lang === 'fi' ? renderFinnish(start, text) : renderRussian(start, text)
  return corrected.split(/\r?\n/u).map((line) => line.trim()).filter(Boolean).join(' ')
}

export function Passage({ lang, start, end, text }: PassageProps) {
  return (
    <p className="passage" data-passage-lang={lang} data-passage-start={start} data-passage-end={end}>
      {renderPassage(lang, start, text)}
    </p>
  )
}
