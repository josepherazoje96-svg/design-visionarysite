import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTween } from '../hooks/useTween'

const ASSUNZIONI = {
  tassoChiusura: 0.20,
  settimanePerMese: 4.33,
}

const VALORI_INIZIALI = {
  leadAlMese: 80,
  percPersi: 20,
  valoreCliente: 800,
  oreManuali: 12,
  costoOrario: 25,
}

// `soft` è il fondo scala del cursore; nella casella si può scrivere fino a `max`
const GRUPPI = [
  {
    id: 'soldi', titolo: 'Lead e ricavi', campi: [
      { key: 'leadAlMese', label: 'Quanti contatti / lead ricevi in media al mese?', max: 2000, soft: 500, step: 5, suffix: '' },
      { key: 'percPersi', label: 'Che percentuale stimi di perdere per risposte lente o mancate?', max: 80, soft: 80, step: 1, suffix: '%' },
      { key: 'valoreCliente', label: 'Qual è il valore medio di un cliente per la tua azienda?', max: 50000, soft: 5000, step: 50, suffix: '€' },
    ],
  },
  {
    id: 'ore', titolo: 'Tempo del team', campi: [
      { key: 'oreManuali', label: 'Quante ore a settimana il team perde su lavoro manuale e ripetitivo?', max: 80, soft: 80, step: 1, suffix: 'h' },
      { key: 'costoOrario', label: "Quanto costa un'ora di lavoro del tuo team (stipendio + costi)?", max: 200, soft: 100, step: 1, suffix: '€/h' },
    ],
  },
]

const INDICE_REPORT = [
  'Analisi completa dei costi nascosti',
  'Le 5 automazioni che implementerei nella tua azienda',
  'Priorità di implementazione',
  'Stima del ROI per ogni automazione',
  'Roadmap personalizzata',
]

const WEBHOOK_URL = 'https://newn8n.visionaryntelligence.com/webhook/c26d5d12-b9d3-43a0-a3c8-24fcef5faca7'

const formatEuro = (n) =>
  new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' }).format(n)

// fondo scala "tondo" per l'asse del grafico (1, 2, 2.5, 5 × 10^n)
const scalaTonda = (v) => {
  if (v <= 0) return 1
  const base = Math.pow(10, Math.floor(Math.log10(v)))
  return [1, 2, 2.5, 5, 10].map((k) => k * base).find((x) => x >= v)
}

function Euro({ value }) {
  return <>{formatEuro(useTween(value))}</>
}

function Numero({ value }) {
  return <>{new Intl.NumberFormat('it-IT', { useGrouping: 'always' }).format(useTween(value))}</>
}

export function ROICalculator() {
  const [valori, setValori] = useState(VALORI_INIZIALI)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [stato, setStato] = useState('idle') // idle | loading | done | error
  const [consent, setConsent] = useState(false)
  const [trap, setTrap] = useState('') // campo trappola anti-bot
  const [errore, setErrore] = useState('')

  const [oggi, setOggi] = useState('')

  useEffect(() => {
    setOggi(new Date().toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }))
  }, [])

  const aggiorna = (key) => (e) => {
    const n = Number(e.target.value)
    setValori((v) => ({ ...v, [key]: Number.isNaN(n) ? 0 : n }))
  }

  const stima = useMemo(() => {
    const leadPersi = valori.leadAlMese * (valori.percPersi / 100)
    const fatturatoPerso = leadPersi * valori.valoreCliente * ASSUNZIONI.tassoChiusura
    const costoLavoro = valori.oreManuali * ASSUNZIONI.settimanePerMese * valori.costoOrario
    const totaleMensile = fatturatoPerso + costoLavoro
    const totaleAnnuale = totaleMensile * 12
    const oreRecuperabili = Math.round(valori.oreManuali * ASSUNZIONI.settimanePerMese * 12 * 0.75)
    const recuperoStimato = Math.round(totaleAnnuale * 0.7)
    const paybackMesi = recuperoStimato > 0 ? Math.max(1, Math.round((2500 / (recuperoStimato / 12)))) : 0
    return {
      leadPersi: Math.round(leadPersi),
      fatturatoPerso: Math.round(fatturatoPerso),
      costoLavoro: Math.round(costoLavoro),
      totaleMensile: Math.round(totaleMensile),
      totaleAnnuale: Math.round(totaleAnnuale),
      oreRecuperabili,
      recuperoStimato,
      roi: recuperoStimato > 0 ? Math.round((recuperoStimato / 2500) * 100) : 0,
      paybackMesi,
    }
  }, [valori])

  const invia = async (e) => {
    e.preventDefault()
    setErrore('')
    if (!email || !nome) return
    if (!consent) {
      setErrore("Per ricevere il report devi accettare l'informativa privacy.")
      return
    }
    if (trap) { // bot: finge il successo senza inviare nulla
      setStato('done')
      return
    }
    try {
      if (Date.now() - Number(localStorage.getItem('roi_last') || 0) < 60000) {
        setErrore('Hai già richiesto il report da poco. Riprova tra un minuto.')
        return
      }
    } catch (_) {}
    setStato('loading')
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          email: email.trim().toLowerCase(),
          consenso_privacy: true,
          consenso_ricontatto: true,
          consenso_data: new Date().toISOString(),
          inputs: {
            leadAlMese: valori.leadAlMese,
            percPersi: valori.percPersi,
            valoreCliente: valori.valoreCliente,
            oreManuali: valori.oreManuali,
            costoOrario: valori.costoOrario,
          },
          results: {
            leadPersi: stima.leadPersi,
            fatturatoPerso: stima.fatturatoPerso,
            costoLavoro: stima.costoLavoro,
            perditaMensile: stima.totaleMensile,
            perditaTotale: stima.totaleAnnuale,
            oreRecuperabili: stima.oreRecuperabili,
            recuperoStimato: stima.recuperoStimato,
            roi: stima.roi,
            paybackMesi: stima.paybackMesi,
          },
        }),
      })
      if (!res.ok) throw new Error(`invio fallito (${res.status})`)
      try { localStorage.setItem('roi_last', String(Date.now())) } catch (_) {}
      setStato('done')
    } catch {
      setStato('error')
    }
  }

  const oreMese = Math.round(valori.oreManuali * ASSUNZIONI.settimanePerMese)
  const quotaSoldi = stima.totaleMensile > 0 ? (stima.fatturatoPerso / stima.totaleMensile) * 100 : 0
  const scala = scalaTonda(stima.totaleAnnuale)

  return (
    <section className="section-pad calc-section" id="calcolatrice">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="section-label">Strumento gratuito</span>
          <h2>
            Quanto <span className="grad-text">denaro perdi</span> ogni mese?
          </h2>
          <p className="sec-sub">
            Lead che aspettano una risposta. Ore che il team passa a fare a mano cose che potrebbero girare da sole.
            Inserisci pochi numeri sulla tua azienda e guarda, in tempo reale, quanto ti costa ogni mese non avere ancora un sistema automatico.
          </p>
        </div>

        <div className="dash reveal">
          <div className="dash-bar">
            <span>Analisi delle perdite</span>
            <span className="dash-live"><i />Aggiornata mentre scrivi</span>
          </div>

          {/* --- INPUT --- */}
          <div className="dash-inputs">
            {GRUPPI.map((g) => (
              <fieldset key={g.id} className={`dash-group dash-group--${g.id}`}>
                <legend>{g.titolo}</legend>
                {g.campi.map((c) => (
                  <div key={c.key} className="dash-field">
                    <label htmlFor={`roi-${c.key}`}>{c.label}</label>
                    <div className="dash-value">
                      <input
                        id={`roi-${c.key}`} type="number" inputMode="numeric" min="0" max={c.max} step={c.step}
                        value={valori[c.key]} onChange={aggiorna(c.key)}
                      />
                      {c.suffix && <span aria-hidden="true">{c.suffix}</span>}
                    </div>
                    <input
                      type="range" min="0" max={c.soft} step={c.step}
                      value={Math.min(valori[c.key], c.soft)} onChange={aggiorna(c.key)}
                      aria-label={c.label}
                      style={{ '--v': `${(Math.min(valori[c.key], c.soft) / c.soft) * 100}%` }}
                    />
                  </div>
                ))}
              </fieldset>
            ))}
          </div>

          {/* --- RISULTATI --- */}
          <div className="dash-main">
            <div className="dash-hero">
              <span className="dash-label">Stima della perdita mensile</span>
              <div className="dash-total"><Euro value={stima.totaleMensile} /></div>
              <p>Circa <b><Euro value={stima.totaleAnnuale} /></b> all'anno, se nulla cambia.</p>
              <div className="dash-split" aria-hidden="true">
                <i style={{ width: `${quotaSoldi}%` }} />
              </div>
            </div>

            <div className="dash-two">
              <div className="dash-cell dash-cell--soldi">
                <span className="dash-label">Denaro perso</span>
                <strong><Euro value={stima.fatturatoPerso} /></strong>
                <small>al mese, da {stima.leadPersi} lead non gestiti</small>
              </div>
              <div className="dash-cell dash-cell--ore">
                <span className="dash-label">Ore sprecate</span>
                <strong><Numero value={oreMese} /> h</strong>
                <small>al mese, che valgono {formatEuro(stima.costoLavoro)}</small>
              </div>
            </div>

            <figure className="dash-chart">
              <figcaption>
                <span className="dash-label">Quanto si accumula in 12 mesi</span>
                <span className="dash-axis">fondo scala {formatEuro(scala)}</span>
              </figcaption>
              <div className="dash-bars" role="img" aria-label={`Perdita cumulata: ${formatEuro(stima.totaleMensile)} al primo mese, ${formatEuro(stima.totaleAnnuale)} al dodicesimo.`}>
                {Array.from({ length: 12 }, (_, i) => (
                  <div className="dash-col" key={i}>
                    <i className="dash-seg--ore" style={{ height: `${(stima.costoLavoro * (i + 1) * 100) / scala}%` }} />
                    <i className="dash-seg--soldi" style={{ height: `${(stima.fatturatoPerso * (i + 1) * 100) / scala}%` }} />
                    <span>{i + 1}</span>
                  </div>
                ))}
              </div>
            </figure>

            <dl className="dash-kpis">
              <div><dt>Ore recuperabili all'anno</dt><dd><Numero value={stima.oreRecuperabili} /> h</dd></div>
              <div><dt>ROI stimato</dt><dd><Numero value={stima.roi} />%</dd></div>
              <div><dt>Payback stimato</dt><dd>{stima.paybackMesi} {stima.paybackMesi === 1 ? 'mese' : 'mesi'}</dd></div>
            </dl>
          </div>
        </div>

        {/* --- REPORT: foglio da consulenza --- */}
        <article className="report reveal">
          <header className="report-head">
            <b>VISIONARY</b>
            <span>Report di analisi{oggi && ` · ${oggi}`}</span>
          </header>

          <div className="report-body">
            <div>
              <span className="report-kicker">Il tuo report è pronto</span>
              <h3>Dove stai perdendo soldi ogni mese</h3>
              <table className="report-table">
                <thead>
                  <tr><th scope="col">Voce</th><th scope="col">Al mese</th><th scope="col">All'anno</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Lead non gestiti</th><td>{formatEuro(stima.fatturatoPerso)}</td><td>{formatEuro(stima.fatturatoPerso * 12)}</td></tr>
                  <tr><th scope="row">Lavoro manuale</th><td>{formatEuro(stima.costoLavoro)}</td><td>{formatEuro(stima.costoLavoro * 12)}</td></tr>
                </tbody>
                <tfoot>
                  <tr><th scope="row">Totale</th><td>{formatEuro(stima.totaleMensile)}</td><td>{formatEuro(stima.totaleAnnuale)}</td></tr>
                </tfoot>
              </table>
            </div>

            <div>
              <p className="report-lead">Quello che hai appena visto è solo un riepilogo. Il report completo include:</p>
              <ol className="report-index">
                {INDICE_REPORT.map((v) => <li key={v}>{v}</li>)}
              </ol>
            </div>
          </div>

          <div className="report-foot">
            {stato !== 'done' ? (
              <form className="calc-report-form" onSubmit={invia}>
                <p className="calc-report-form-label">Inserisci la tua email per riceverlo gratuitamente.</p>
                <div className="calc-report-fields">
                  <input type="text" required placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} aria-label="Nome" />
                  <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Indirizzo email" />
                  <button type="submit" className="btn report-btn" disabled={stato === 'loading'}>
                    {stato === 'loading' ? 'Invio in corso…' : 'Ricevi il Report Completo'}
                  </button>
                </div>
                <div className="hp-field" aria-hidden="true">
                  <label>
                    Non compilare questo campo
                    <input type="text" name="company_website" tabIndex={-1} autoComplete="off"
                      value={trap} onChange={(e) => setTrap(e.target.value)} />
                  </label>
                </div>
                <label className="consent">
                  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                  <span>
                    Ho letto l'<Link to="/privacy-policy">informativa privacy</Link> e acconsento
                    a ricevere il report via email e a essere ricontattato sul risultato.
                  </span>
                </label>
                {(errore || stato === 'error') && (
                  <p className="calc-report-error" role="alert">
                    {errore || 'Qualcosa è andato storto. Riprova tra qualche secondo.'}
                  </p>
                )}
              </form>
            ) : (
              <div className="calc-email-sent">
                <p>✓ Perfetto: il report personalizzato sta per arrivare nella tua casella.</p>
                <a href="#prezzi" className="arrow-link">Vuoi parlarne direttamente? Prenota una call <span className="ar">→</span></a>
              </div>
            )}
          </div>
        </article>

        <p className="calc-note reveal">
          Stima calcolata su un tasso di chiusura medio del 20% sui lead recuperati e {ASSUNZIONI.settimanePerMese.toLocaleString('it-IT')} settimane lavorative al mese,
          gli stessi parametri prudenziali che usiamo nelle prime analisi con i clienti. È un punto di partenza per ragionare sui numeri,
          non un audit completo: quelli reali li costruiamo insieme nella prima chiamata.
        </p>
      </div>
    </section>
  )
}
