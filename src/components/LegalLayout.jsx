import { Link, useLocation } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { openCookiePrefs } from '../lib/consent'

export function LegalLayout({ eyebrow, title, updated, children }) {
  const { pathname } = useLocation()
  usePageMeta(pathname)

  return (
    <div className="legal-page">
      <a className="skip-link" href="#main">Vai al contenuto</a>
      <nav className="nav" id="nav">
        <div className="nav-pill">
          <Link to="/" className="nav-mark" aria-label="Visionary, torna alla home">
            <img src="/assets/visionary-logo-sm.webp" alt="Visionary" width="61" height="36" />
          </Link>
          <Link to="/" className="btn btn-glass nav-cta">← Torna al sito</Link>
        </div>
      </nav>

      <main id="main">
        <header className="legal-header">
          <span className="section-label">{eyebrow}</span>
          <h1 className="legal-title">{title}</h1>
          {updated && <p className="legal-updated">Ultimo aggiornamento: {updated}</p>}
        </header>

        <div className="legal-body">{children}</div>
      </main>

      <footer className="footer legal-footer">
        <div className="wrap">
          <div className="footer-bottom">
            <span className="privacy">
              Per domande su questo documento scrivi a{' '}
              <a href="mailto:info@visionaryntelligence.com">info@visionaryntelligence.com</a>
            </span>
            <button type="button" className="f-link-btn" onClick={openCookiePrefs}>Gestisci cookie</button>
            <span>© 2026 Visionary di Joseph Erazo Rodriguez · P.IVA 13114770012 · Torino. Tutti i diritti riservati.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
