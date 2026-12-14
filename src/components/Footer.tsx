import { contact } from '../contact'
import type { LocaleProps } from '../routes'
import { ContactDetails } from './ContactDetails'

export function Footer({ lang }: LocaleProps) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <p className="footer-brand">{contact.companyName}</p>
        <ContactDetails lang={lang} />
      </div>
    </footer>
  )
}
