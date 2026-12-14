import { ContactDetails } from '../components/ContactDetails'
import type { LocaleProps } from '../routes'

export function Contact({ lang }: LocaleProps) {
  return (
    <div className="contact-content">
      <ContactDetails lang={lang} />
      <img className="page-photo" src={`${import.meta.env.BASE_URL}photos/house-decor.webp`} alt="" width={1080} height={720} />
    </div>
  )
}
