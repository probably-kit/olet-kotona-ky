import { contact } from '../contact'
import { copy } from '../i18n'
import type { LocaleProps } from '../routes'

export function ContactDetails({ lang }: LocaleProps) {
  const labels = copy[lang]

  return (
    <address className="contact-details">
      <dl>
        <div>
          <dt>{labels.phone}</dt>
          <dd><a href={contact.phoneHref}>{contact.phone}</a></dd>
        </div>
        <div>
          <dt>{labels.email}</dt>
          <dd><a href={contact.emailHref}>{contact.email}</a></dd>
        </div>
        <div>
          <dt>{labels.address}</dt>
          <dd>{contact.address}</dd>
        </div>
        <div>
          <dt>{labels.id}</dt>
          <dd>{contact.businessId}</dd>
        </div>
      </dl>
    </address>
  )
}
