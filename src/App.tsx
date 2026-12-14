import { useLayoutEffect } from 'react'
import { Navigate, useLocation } from 'react-router'
import { Layout } from './components/Layout'
import { copy, type Lang } from './i18n'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Payment } from './pages/Payment'
import { Plan } from './pages/Plan'
import { Services } from './pages/Services'
import { isLanguage, readRoute, redirectPath } from './routes'

const languageKey = 'olet.lang'

function savedLanguage(): Lang {
  try {
    const value = window.localStorage.getItem(languageKey)
    if (isLanguage(value)) return value
  } catch {
    // The URL still selects the language when storage is unavailable.
  }
  return 'fi'
}

export function App() {
  const { pathname } = useLocation()
  const route = readRoute(pathname)
  const lang = route?.lang

  useLayoutEffect(() => {
    if (lang === undefined) return
    document.documentElement.lang = lang

    try {
      window.localStorage.setItem(languageKey, lang)
    } catch {
      // Navigation works even when the browser blocks storage.
    }
  }, [lang])

  if (route === undefined) {
    return <Navigate to={redirectPath(pathname, pathname === '/' ? savedLanguage() : 'fi')} replace />
  }

  const heading = route.page === 'home' ? copy[route.lang].hero : copy[route.lang].pages[route.page]

  return (
    <Layout {...route}>
      <h1>{heading}</h1>
      {route.page === 'about' && <About lang={route.lang} />}
      {route.page === 'services' && <Services lang={route.lang} />}
      {route.page === 'payment' && <Payment lang={route.lang} />}
      {route.page === 'plan' && <Plan lang={route.lang} />}
      {route.page === 'contact' && <Contact lang={route.lang} />}
    </Layout>
  )
}
