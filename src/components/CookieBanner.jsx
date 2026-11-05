import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { OPEN_EVENT, readConsent, saveConsent } from '../lib/consent'

// Banner di consenso. Appare solo nel browser (sul server non rende nulla).
// "Rifiuta tutti" e "Accetta tutti" hanno lo stesso peso visivo, come richiesto dal Garante.
export function CookieBanner() {
  const [aperto, setAperto] = useState(false)
  const [personalizza, setPersonalizza] = useState(false)
  const [analitici, setAnalitici] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const titolo = useRef(null)

  useEffect(() => {
    if (!readConsent()) setAperto(true)
    const riapri = () => {
      const c = readConsent()
      setAnalitici(!!c?.analytics)
      setMarketing(!!c?.marketing)
      setPersonalizza(true)
      setAperto(true)
    }
    window.addEventListener(OPEN_EVENT, riapri)
    return () => window.removeEventListener(OPEN_EVENT, riapri)
  }, [])

  // se l'utente lo riapre dal footer, il focus va al banner
  useEffect(() => {
    if (aperto && personalizza) titolo.current?.focus()
  }, [aperto, personalizza])

  const scegli = (a, m) => {
    saveConsent({ analytics: a, marketing: m })
    setAperto(false)
    setPersonalizza(false)
  }

  if (!aperto) return null

  return (
    <div className="cookie" role="dialog" aria-modal="false" aria-labelledby="cookie-titolo" aria-describedby="cookie-testo">
      <div className="cookie-card lg-strong">
        <h2 id="cookie-titolo" className="cookie-titolo" ref={titolo} tabIndex={-1}>La tua privacy</h2>
        <p id="cookie-testo" className="cookie-testo">
          Il sito usa solo strumenti tecnici, necessari al suo funzionamento. Solo con il tuo consenso possiamo usare anche
          strumenti di analisi e di marketing (Google Analytics, Meta Pixel) per capire come viene usato il sito e misurare le campagne.
          Puoi accettare, rifiutare o scegliere. Dettagli nella <Link to="/cookie-policy">Cookie Policy</Link>.
        </p>

        {personalizza && (
          <div className="cookie-prefs">
            <label className="cookie-riga">
              <span><b>Necessari</b><small>Servono al funzionamento del sito. Sempre attivi.</small></span>
              <input type="checkbox" role="switch" checked disabled aria-label="Cookie necessari, sempre attivi" />
            </label>
            <label className="cookie-riga">
              <span><b>Analitici</b><small>Statistiche sull'uso del sito (Google Analytics).</small></span>
              <input type="checkbox" role="switch" checked={analitici} onChange={(e) => setAnalitici(e.target.checked)} />
            </label>
            <label className="cookie-riga">
              <span><b>Marketing</b><small>Misurazione delle campagne pubblicitarie (Meta Pixel).</small></span>
              <input type="checkbox" role="switch" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
            </label>
          </div>
        )}

        <div className="cookie-azioni">
          <button type="button" className="btn btn-glass" onClick={() => scegli(false, false)}>Rifiuta tutti</button>
          <button type="button" className="btn btn-glass" onClick={() => scegli(true, true)}>Accetta tutti</button>
          {personalizza ? (
            <button type="button" className="btn btn-white cookie-salva" onClick={() => scegli(analitici, marketing)}>Salva le scelte</button>
          ) : (
            <button type="button" className="cookie-link" onClick={() => setPersonalizza(true)}>Personalizza</button>
          )}
        </div>
      </div>
    </div>
  )
}
