import { ContactDetails } from '../components/ContactDetails'
import type { LocaleProps } from '../routes'

export function Contact({ lang }: LocaleProps) {
  return <ContactDetails lang={lang} />
}
