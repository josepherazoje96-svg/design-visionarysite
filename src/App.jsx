import { useEffect, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Article from './pages/Article'
import Articles from './pages/Articles'
import { AnimatedBg } from './components/AnimatedBg'
import { AuditForm } from './components/AuditForm'
import { CaseStudies } from './components/CaseStudies'
import { CookieBanner } from './components/CookieBanner'
import { FAQ } from './components/FAQ'
import { Founder } from './components/Founder'
import { Odometer } from './components/Odometer'
import { ROICalculator } from './components/ROICalculator'
import { LeadScene } from './components/LeadScene'
import { Services } from './components/Services'
import { useAnimations } from './hooks/useAnimations'
import { usePageMeta } from './hooks/usePageMeta'
import { openCookiePrefs } from './lib/consent'
import CookiePolicy from './pages/CookiePolicy'
import NotFound from './pages/NotFound'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'

const HERO_VIDEO = '/assets/hero.mp4'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/articoli" element={<Articles />} />
        <Route path="/articoli/:slug" element={<Article />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/termini-e-condizioni" element={<TermsOfService />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <CookieBanner />
    </>
  )
}

const MARQUEE = [
  'Lead generation', 'Preventivi automatici', 'Qualificatore lead', 'Bot WhatsApp', 'Assistenza 24/7',
  'CRM connesso', 'Siti & landing', 'Funnel di vendita', 'App su misura', 'Dashboard', 'Avatar AI', 'Piano editoriale',
]

function Landing() {
  useAnimations()
  usePageMeta('/')
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menu])

  return (
    <>
      <AnimatedBg />

      <a className="skip-link" href="#main">Vai al contenuto</a>

      {/* NAV */}
      <nav className="nav" id="nav">
        <div className="nav-pill rise" style={{ '--d': '0s' }}>
          <a href="#top" className="nav-mark" aria-label="Visionary">
            <img src="/assets/visionary-logo-sm.webp" alt="Visionary" width="61" height="36" />
          </a>
          <div className="nav-links">
            <a href="#automazioni">Servizi</a>
            <a href="#processo">Processo</a>
            <a href="#casi">Casi studio</a>
            <a href="#fondatore">Chi sono</a>
            <Link to="/articoli">Articoli</Link>
          </div>
          <a href="#prezzi" className="btn btn-white nav-cta">Richiedi l'analisi gratuita</a>
          <button
            type="button"
            className={`burger${menu ? ' is-open' : ''}`}
            aria-label={menu ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
          >
            <i /><i />
          </button>
        </div>
      </nav>

      <div className={`menu${menu ? ' is-open' : ''}`} aria-hidden={!menu} onClick={() => setMenu(false)}>
        <ul className="menu-list">
          <li><a href="#automazioni">Servizi</a></li>
          <li><a href="#processo">Processo</a></li>
          <li><a href="#casi">Casi studio</a></li>
          <li><a href="#fondatore">Chi sono</a></li>
          <li><Link to="/articoli">Articoli</Link></li>
        </ul>
        <a href="#prezzi" className="btn btn-white btn-lg">Richiedi l'analisi gratuita</a>
      </div>

      <main id="main">
      {/* HERO */}
      <header id="top" className="cx-hero">
        <div className="cx-plate" aria-hidden="true">
          <video
            className="cx-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/assets/hero-poster.jpg"
            ref={(el) => {
              if (el && window.matchMedia('(prefers-reduced-motion: reduce)').matches) el.pause()
            }}
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
        </div>
        <div className="cx-hero-inner">
          <span className="cx-eyebrow rise" style={{ '--d': '.08s' }}><i />AI Automation Agency · Torino</span>
          <h1 className="cx-h1 rise" style={{ '--d': '.16s' }}>
            Sistemi <em>intelligenti</em> che lavorano per la tua azienda <em>giorno e notte</em>.
          </h1>
          <p className="cx-sub rise" style={{ '--d': '.26s' }}>
            Riduci i costi, aumenta la produttività e libera tempo grazie a sistemi IA su misura.
          </p>
          <div className="cx-cta rise" style={{ '--d': '.36s' }}>
            <a href="#prezzi" className="btn btn-glass btn-lg">
              Richiedi l'analisi gratuita
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7" /><path d="M7 7h10v10" /></svg>
            </a>
            <a href="#processo" className="btn btn-text btn-lg">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4" /></svg>
              Guarda come funziona
            </a>
          </div>
          <div className="cx-trust rise" style={{ '--d': '.46s' }}>
            <span>Nessun impegno</span>
            <span>Analisi personalizzata</span>
            <span>Risposta entro 24h</span>
          </div>
        </div>
        <div className="cx-cue" aria-hidden="true"><span>Scorri</span><b /></div>
      </header>

      {/* STATS */}
      <section className="cx-stats" aria-label="Risultati">
        <div className="stats-grid">
          <div className="stat reveal">
            <div className="num grad-text">
              <Odometer value={10} />–<Odometer value={30} /><span className="unit">h</span>
            </div>
            <div className="lab">di lavoro manuale eliminato ogni settimana</div>
          </div>
          <div className="stat reveal">
            <div className="num grad-text">&lt;<Odometer value={2} /><span className="unit">min</span></div>
            <div className="lab">tempo medio di risposta ai clienti</div>
          </div>
          <div className="stat reveal">
            <div className="num grad-text">
              <Odometer value={2} />–<Odometer value={4} /><span className="unit">sett.</span>
            </div>
            <div className="lab">dal primo incontro al sistema online</div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i}>{t}<b /></span>
          ))}
        </div>
      </div>

      {/* PROBLEMA: simulazione */}
      <LeadScene />

      <section className="section-pad problema">
        <div className="wrap">
          <div className="chain reveal" aria-label="Ogni azienda funziona allo stesso modo">
            {['Marketing', 'Vendita', 'Chiusura', 'Onboarding', 'Delivery', 'Post-vendita'].map((n, i) => (
              <span key={n} style={{ '--n': i }}>{n}</span>
            ))}
          </div>
          <div className="body reveal">
            <p>Ogni azienda funziona esattamente allo stesso modo: Marketing → Vendita → Chiusura → Onboarding → Delivery → Post-vendita.</p>
            <p>
              Se perdi clienti nel marketing, non importa avere un ottimo prodotto.
              Se non gestisci bene il post-vendita, perdi ricavi anche con molte vendite.
              Potresti ampliare il team, ma il problema non è quante persone hai, è su cosa stanno investendo il loro tempo.
            </p>
            <p><strong>Non serve più personale: serve che il lavoro ripetitivo smetta di assorbire risorse preziose.</strong></p>
          </div>
          <a href="#automazioni" className="arrow-link reveal">
            Vedi cosa si può automatizzare nella tua azienda <span className="ar">→</span>
          </a>
        </div>
      </section>

      {/* CALCOLATRICE — strumento gratuito */}
      <ROICalculator />

      {/* SERVIZI */}
      <Services />

      {/* PROCESSO */}
      <section className="section-pad processo" id="processo">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="section-label">03 · Processo</span>
            <h2>Dal primo incontro al sistema operativo: <span className="grad-text">4 passaggi</span>.</h2>
          </div>

          <div className="steps">
            <div className="steps-fill" aria-hidden="true" />
            <div className="step" style={{ '--i': 0 }}>
              <div className="s-num">01</div>
              <h3>Analisi</h3>
              <div className="s-time">1 incontro · 30 minuti</div>
              <p>Capiamo quali processi consumano più ore e dove stai perdendo lead.</p>
            </div>
            <div className="step" style={{ '--i': 1 }}>
              <div className="s-num">02</div>
              <h3>Progettazione</h3>
              <div className="s-time">3–5 giorni</div>
              <p>Stabiliamo cosa automatizzare, in quale ordine, con gli strumenti che hai già.</p>
            </div>
            <div className="step" style={{ '--i': 2 }}>
              <div className="s-num">03</div>
              <h3>Costruzione</h3>
              <div className="s-time">2–3 settimane</div>
              <p>Costruiamo e testiamo il sistema. Nessun codice da parte tua. Nessuna configurazione.</p>
            </div>
            <div className="step" style={{ '--i': 3 }}>
              <div className="s-num">04</div>
              <h3>Avvio</h3>
              <div className="s-time">Online + monitoraggio</div>
              <p>Il sistema va online. Monitoriamo i primi giorni e aggiustiamo ciò che non funziona.</p>
            </div>
          </div>

          <a href="#prezzi" className="arrow-link reveal">
            Richiedi l'analisi gratuita <span className="ar">→</span>
          </a>
        </div>
      </section>

      {/* CASI STUDIO */}
      <CaseStudies />

      {/* IL FONDATORE */}
      <Founder />

      {/* AUDIT FORM — Diagnosi Operativa Gratuita */}
      <AuditForm />

      {/* FAQ */}
      <FAQ />

      {/* CTA FINALE */}
      <section className="section-pad cta-final" id="contatto">
        <div className="wrap">
          <div className="cta-card glass-strong reveal">
            <span className="kicker"><span className="dot" />Analisi gratuita</span>
            <h2>
              30 minuti. Sai <span className="grad-text">esattamente quante ore</span> stai perdendo ogni settimana.
            </h2>
            <p className="sub">Nessun impegno. Nessuna demo. Solo un'analisi reale del tuo caso.</p>
            <a href="#prezzi" className="btn btn-white btn-lg">
              Richiedi l'analisi gratuita
            </a>
            <p className="urgency">
              Prendiamo al massimo <b>4 nuovi clienti</b> al mese. Questo mese restano <b>2 posti</b>.
            </p>
          </div>
        </div>
      </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer-top">
            <div>
              <a href="#top" className="footer-logo" aria-label="Visionary">
                <img src="/assets/visionary-logo-sm.webp" alt="Visionary" width="75" height="44" loading="lazy" />
              </a>
              <p className="f-tag">
                L'intelligenza artificiale non è più un'opzione, è una necessità competitiva.
              </p>
            </div>
            <div className="f-links">
              <div className="f-col">
                <span className="h">Sito</span>
                <a href="#automazioni">Automazioni</a>
                <a href="#processo">Processo</a>
                <a href="#casi">Casi studio</a>
                <a href="#fondatore">Chi sono</a>
                <Link to="/articoli">Articoli</Link>
              </div>
              <div className="f-col">
                <span className="h">Contatti</span>
                <a href="#prezzi">Richiedi l'analisi gratuita</a>
                <a href="mailto:info@visionaryntelligence.com">info@visionaryntelligence.com</a>
              </div>
              <div className="f-col">
                <span className="h">Note legali</span>
                <Link to="/privacy-policy">Privacy Policy</Link>
                <Link to="/cookie-policy">Cookie Policy</Link>
                <button type="button" className="f-link-btn" onClick={openCookiePrefs}>Gestisci cookie</button>
                <Link to="/termini-e-condizioni">Termini e Condizioni</Link>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Visionary di Joseph Erazo Rodriguez · P.IVA 13114770012 · Torino. Tutti i diritti riservati.</span>
          </div>
        </div>
      </footer>
    </>
  )
}
