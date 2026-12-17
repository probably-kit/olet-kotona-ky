import { contact } from '../contact'
import { copy } from '../i18n'
import type { LocaleProps } from '../routes'

interface ContactDetailsProps extends LocaleProps {
  group?: 'all' | 'communication' | 'business'
}

export function ContactDetails({ lang, group = 'all' }: ContactDetailsProps) {
  const labels = copy[lang]

  return (
    <address className="contact-details">
      <dl>
        {group !== 'business' && (
          <>
            <div>
              <dt>{labels.phone}</dt>
              <dd><a href={contact.phoneHref}>{contact.phone}</a></dd>
            </div>
            <div>
              <dt>{labels.email}</dt>
              <dd><a href={contact.emailHref}>{contact.email}</a></dd>
            </div>
          </>
        )}
        {group !== 'communication' && (
          <>
            <div>
              <dt>{labels.address}</dt>
              <dd>{contact.address}</dd>
            </div>
            <div>
              <dt>{labels.id}</dt>
              <dd>{contact.businessId}</dd>
            </div>
          </>
        )}
      </dl>
    </address>
  )
}
