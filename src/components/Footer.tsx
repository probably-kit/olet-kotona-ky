import { contact } from '../contact'
import type { RouteProps } from '../routes'
import { ContactDetails } from './ContactDetails'

export function Footer({ lang, page }: RouteProps) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <p className="footer-brand">{contact.companyName}</p>
        {page !== 'contact' && <ContactDetails lang={lang} />}
      </div>
    </footer>
  )
}
