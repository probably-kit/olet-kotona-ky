import { useLayoutEffect } from 'react'
import { Navigate, useLocation } from 'react-router'
import { Head } from './components/Head'
import { Layout } from './components/Layout'
import { copy, type Lang } from './i18n'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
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
    try {
      window.localStorage.setItem(languageKey, lang)
    } catch {
      // Navigation works even when the browser blocks storage.
    }
  }, [lang])

  if (route === undefined) {
    return <Navigate to={redirectPath(pathname, pathname === '/' ? savedLanguage() : 'fi')} replace />
  }

  return (
    <Layout {...route}>
      <Head {...route} />
      {route.page === 'home'
        ? <Home lang={route.lang} />
        : (
          <>
            <header className="page-banner">
              <div className="shell">
                <h1>{copy[route.lang].pages[route.page]}</h1>
              </div>
            </header>
            <div className="shell interior-content">
              {route.page === 'about' && <About lang={route.lang} />}
              {route.page === 'services' && <Services lang={route.lang} />}
              {route.page === 'payment' && <Payment lang={route.lang} />}
              {route.page === 'plan' && <Plan lang={route.lang} />}
              {route.page === 'contact' && <Contact lang={route.lang} />}
            </div>
          </>
        )}
    </Layout>
  )
}
