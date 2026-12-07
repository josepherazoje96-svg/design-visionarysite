import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/manrope'
import '@fontsource-variable/space-grotesk'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import './styles/tailwind.css'
import './styles/forms.css'
import './styles/cinema.css'
import './styles/liquid.css'
import './styles/sections.css'
import App from './App.jsx'
import { initConsent } from './lib/consent'

// riattiva gli strumenti per cui l'utente ha già dato il consenso
initConsent()

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}
if (!window.location.hash) {
  window.scrollTo(0, 0)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
