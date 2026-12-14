import { contact } from '../contact'
import { copy } from '../i18n'
import type { LocaleProps } from '../routes'

export function CallLink({ lang }: LocaleProps) {
  return (
    <a className="call-link" href={contact.phoneHref}>
      {copy[lang].call} {contact.phone}
    </a>
  )
}
