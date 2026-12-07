import { useEffect, useState } from 'react'
import { reducedMotion, useInView } from '../hooks/useInView'

const START = 22 * 60 + 47 // 22:47
const DURATA = 15000 // ms per vedere tutta la notte

// avanzamento (0-100) → minuti simulati: i primi istanti sono lenti, poi la notte corre
const TEMPO = [[0, 0], [22, 1], [48, 3], [60, 4], [74, 45], [86, 190], [100, 613]]

const minuti = (t) => {
  for (let i = 1; i < TEMPO.length; i++) {
    const [t1, m1] = TEMPO[i]
    const [t0, m0] = TEMPO[i - 1]
    if (t <= t1) return Math.round(m0 + ((t - t0) / (t1 - t0)) * (m1 - m0))
  }
  return TEMPO[TEMPO.length - 1][1]
}

const orario = (m) => {
  const x = (START + m) % 1440
  return `${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`
}

const durata = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`)

const SENZA = [
  { at: 3, who: 'in', ora: '22:47', text: 'Buonasera, vorrei un preventivo.' },
  { at: 30, who: 'sys', text: 'Il team è offline. Nessuno vede il messaggio.' },
  { at: 72, who: 'in', ora: '23:25', text: 'C’è qualcuno?' },
  { at: 86, who: 'sys', text: 'Il cliente scrive a un’altra azienda.' },
  { at: 99, who: 'out', ora: '09:00', text: 'Buongiorno, ci scusi per l’attesa!', muted: true },
]

const CON = [
  { at: 3, who: 'in', ora: '22:47', text: 'Buonasera, vorrei un preventivo.' },
  { at: 14, who: 'out', ora: '22:47', text: 'Buonasera! Volentieri. Di cosa ha bisogno?' },
  { at: 28, who: 'in', ora: '22:48', text: 'Un sito con le prenotazioni online.' },
  { at: 40, who: 'out', ora: '22:48', text: 'Perfetto. Domani alle 10:00 o alle 15:00?' },
  { at: 52, who: 'in', ora: '22:50', text: 'Alle 10.' },
  { at: 62, who: 'out', ora: '22:50', text: 'Confermato. Le mando il promemoria alle 9:00.' },
]

const NODI = [
  { at: 5, label: 'Richiesta', sub: 'WhatsApp' },
  { at: 14, label: 'Risposta', sub: 'in meno di 2 minuti' },
  { at: 36, label: 'Qualifica', sub: 'richiesta capita' },
  { at: 62, label: 'Agenda', sub: 'appuntamento fissato' },
  { at: 74, label: 'Follow-up', sub: 'già programmato' },
]

function Chat({ messaggi, t }) {
  return (
    <ol className="os-chat">
      {messaggi.map((m) => (
        <li key={m.text} className={`os-msg os-msg--${m.who}${m.muted ? ' os-msg--late' : ''}${t >= m.at ? ' is-on' : ''}`}>
          <span>{m.text}</span>
          {m.ora && <time>{m.ora}</time>}
        </li>
      ))}
    </ol>
  )
}

export function LeadScene() {
  const [ref, inView] = useInView(0.35)
  const [t, setT] = useState(100)
  const [play, setPlay] = useState(false)
  const [partita, setPartita] = useState(false)

  // alla prima volta che entra sullo schermo la simulazione riparte da 22:47
  useEffect(() => {
    if (reducedMotion()) {
      setPartita(true)
      return
    }
    setT(0)
  }, [])

  useEffect(() => {
    if (inView && !partita) {
      setPartita(true)
      setPlay(true)
    }
  }, [inView, partita])

  useEffect(() => {
    if (!play || !inView) return
    let raf = 0
    let prima = performance.now()
    const passo = (ora) => {
      const delta = ((ora - prima) / DURATA) * 100
      prima = ora
      setT((v) => Math.min(100, v + delta))
      raf = requestAnimationFrame(passo)
    }
    raf = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(raf)
  }, [play, inView])

  useEffect(() => {
    if (t >= 100) setPlay(false)
  }, [t])

  const m = minuti(t)
  const perso = t >= 86
  const risposto = t >= 14
  const fissato = t >= 62
  const nonLetti = (t >= 3 ? 1 : 0) + (t >= 72 ? 1 : 0)

  const comando = () => {
    if (t >= 100) {
      setT(0)
      setPlay(true)
    } else setPlay((v) => !v)
  }

  return (
    <section className="section-pad os-section" aria-labelledby="problema-titolo">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="section-label">01 · Il problema</span>
          <h2 id="problema-titolo">
            Stai perdendo <span className="cy">ore e clienti</span>. Entrambi hanno un costo.
          </h2>
          <p className="os-intro">Stessa richiesta, stessa ora. Guarda cosa succede, oppure trascina il tempo.</p>
        </div>

        <div className="os" ref={ref}>
          <div className="os-bar">
            <span className="os-title"><i className={play ? 'is-live' : ''} />Simulazione in tempo reale</span>
            <strong className="os-clock">{orario(m)}</strong>
          </div>

          <div className="os-panes">
            <div className={`os-pane os-pane--off${perso ? ' is-lost' : ''}`}>
              <header>
                <h3>Senza sistema</h3>
                <span className={`os-badge${nonLetti ? ' is-on' : ''}`}>{nonLetti} non {nonLetti === 1 ? 'letto' : 'letti'}</span>
              </header>
              <Chat messaggi={SENZA} t={t} />
              <dl className="os-readout">
                <div><dt>Senza risposta da</dt><dd>{durata(m)}</dd></div>
                <div><dt>Cliente</dt><dd className="os-bad">{perso ? 'Perso' : t >= 30 ? 'Si raffredda' : 'In attesa'}</dd></div>
              </dl>
            </div>

            <div className="os-pane os-pane--on">
              <header>
                <h3>Con Visionary</h3>
                <span className={`os-badge os-badge--ok${risposto ? ' is-on' : ''}`}>
                  {fissato ? 'Appuntamento fissato' : risposto ? 'Assistente attivo' : 'In ascolto'}
                </span>
              </header>
              <Chat messaggi={CON} t={t} />
              <dl className="os-readout">
                <div><dt>Prima risposta</dt><dd>{risposto ? 'Subito' : 'In corso'}</dd></div>
                <div><dt>Cliente</dt><dd className="os-good">{fissato ? 'In agenda, 10:00' : risposto ? 'In conversazione' : 'Nuovo'}</dd></div>
              </dl>
            </div>
          </div>

          <ol className="os-flow" aria-label="Cosa fa il sistema">
            {NODI.map((n) => (
              <li key={n.label} className={t >= n.at ? 'is-on' : ''}>
                <i aria-hidden="true" />
                <b>{n.label}</b>
                <small>{n.sub}</small>
              </li>
            ))}
          </ol>

          <div className="os-controls">
            <button type="button" className="os-play" onClick={comando} aria-label={play ? 'Metti in pausa' : t >= 100 ? 'Rivedi la simulazione' : 'Avvia la simulazione'}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {play
                  ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                  : t >= 100
                    ? <path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z" />
                    : <path d="M8 5l12 7-12 7z" />}
              </svg>
            </button>
            <input
              type="range" min="0" max="100" step="0.5" value={t}
              onChange={(e) => { setPlay(false); setT(Number(e.target.value)) }}
              aria-label="Trascina il tempo della simulazione"
              aria-valuetext={orario(m)}
              style={{ '--v': `${t}%` }}
            />
          </div>
        </div>

        <p className={`os-verdict${t > 90 ? ' is-on' : ''}`}>
          Stessa richiesta. Stessa ora. <span className="cy">Due esiti diversi.</span>
        </p>
      </div>
    </section>
  )
}
