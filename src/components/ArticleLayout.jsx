import { Link, useLocation } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { openCookiePrefs } from '../lib/consent'

export function ArticleLayout({ children }) {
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

      <main id="main">{children}</main>

      <footer className="footer legal-footer">
        <div className="wrap">
          <div className="footer-bottom">
            <Link to="/articoli">Tutti gli articoli</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <button type="button" className="f-link-btn" onClick={openCookiePrefs}>Gestisci cookie</button>
            <span>© 2026 Visionary di Joseph Erazo Rodriguez · P.IVA 13114770012 · Torino. Tutti i diritti riservati.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
