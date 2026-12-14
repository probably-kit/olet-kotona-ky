import type { Lang } from './i18n'
import en from './locales/en.json'
import fi from './locales/fi.json'
import ru from './locales/ru.json'

export interface Passage {
  readonly start: number
  readonly end: number
  readonly text: string
}

interface PagePassages {
  readonly about: readonly Passage[]
  readonly serviceLead: Passage
  readonly serviceItems: readonly Passage[]
  readonly planReference: Passage
  readonly payment: Passage
  readonly objective: Passage
}

interface Starts {
  about: readonly number[]
  serviceLead: number
  serviceItems: readonly number[]
  planReference: number
  payment: number
  objective: number
  lastLine: number
}

const starts = {
  fi: {
    about: [1, 9, 15, 16, 18, 25, 35],
    serviceLead: 41,
    serviceItems: [43, 46, 47, 48, 49, 50, 51, 52, 54, 55],
    planReference: 56,
    payment: 58,
    objective: 60,
    lastLine: 62,
  },
  en: {
    about: [1, 10, 18, 21, 24, 32, 44],
    serviceLead: 51,
    serviceItems: [52, 55, 57, 58, 59, 60, 61, 62, 63, 64],
    planReference: 65,
    payment: 67,
    objective: 70,
    lastLine: 73,
  },
  ru: {
    about: [1, 10, 18, 23, 26, 35, 47],
    serviceLead: 55,
    serviceItems: [56, 59, 61, 63, 64, 65, 67, 68, 70, 71],
    planReference: 72,
    payment: 74,
    objective: 77,
    lastLine: 79,
  },
} satisfies Record<Lang, Starts>

function slicePassages(source: string, lines: Starts): PagePassages {
  const offsets = [0, ...Array.from(source.matchAll(/\n/gu), ({ index }) => index + 1)]
  if (offsets.at(-1) !== source.length) {
    offsets.push(source.length)
  }
  if (offsets.length !== lines.lastLine + 1) {
    throw new RangeError(`Expected ${lines.lastLine} source lines, found ${offsets.length - 1}`)
  }

  function slice(start: number, next: number): Passage {
    if (!Number.isInteger(start) || !Number.isInteger(next) || start < 1 ||
        next <= start || next > offsets.length) {
      throw new RangeError(`Invalid source range ${start}–${next - 1}`)
    }

    return { start, end: next - 1, text: source.slice(offsets[start - 1], offsets[next - 1]) }
  }

  return {
    about: lines.about.map((start, index) => slice(start, lines.about[index + 1] ?? lines.serviceLead)),
    serviceLead: slice(lines.serviceLead, lines.serviceItems[0]),
    serviceItems: lines.serviceItems.map((start, index) => slice(start, lines.serviceItems[index + 1] ?? lines.planReference)),
    planReference: slice(lines.planReference, lines.payment),
    payment: slice(lines.payment, lines.objective),
    objective: slice(lines.objective, lines.lastLine + 1),
  }
}

export const passages = {
  fi: slicePassages(fi.source, starts.fi),
  en: slicePassages(en.source, starts.en),
  ru: slicePassages(ru.source, starts.ru),
} satisfies Record<Lang, PagePassages>
