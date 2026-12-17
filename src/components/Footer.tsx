import { contact } from '../contact'
import { Link } from 'react-router'
import { copy } from '../i18n'
import { pagePath, pages, type RouteProps } from '../routes'
import { ContactDetails } from './ContactDetails'

export function Footer({ lang, page }: RouteProps) {
  return (
    <footer className="site-footer">
      <div className="shell footer-content">
        <div>
          <Link className="footer-brand brand-link" to={pagePath(lang, 'home')}>
            <img src={`${import.meta.env.BASE_URL}brand.webp`} alt="" width={324} height={212} />
            {contact.companyName}
          </Link>
          {page !== 'contact' && <ContactDetails lang={lang} group="communication" />}
        </div>
        <ul className="footer-links">
          {pages.map((item) => (
            <li key={item}><Link to={pagePath(lang, item)}>{copy[lang].pages[item]}</Link></li>
          ))}
        </ul>
        {page !== 'contact' && <ContactDetails lang={lang} group="business" />}
      </div>
    </footer>
  )
}
