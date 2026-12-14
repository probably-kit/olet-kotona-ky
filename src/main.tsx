import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

const companyName = {
  fi: 'Olet kotona Ky',
  en: 'Olet kotona Ky',
  ru: 'Olet kotona Ky',
} satisfies Record<'fi' | 'en' | 'ru', string>

const root = document.getElementById('root')

if (root === null) {
  throw new Error('Missing application root')
}

createRoot(root).render(
  <StrictMode>
    <main>
      <h1>{companyName.fi}</h1>
    </main>
  </StrictMode>,
)
