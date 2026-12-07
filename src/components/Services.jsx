import { useEffect, useRef, useState } from 'react'

/* ---------- Visualizzazioni: una per servizio ---------- */

const FLUSSO = [
  { x: 100, y: 8, w: 120, t: 'Modulo sito' },
  { x: 100, y: 118, w: 120, t: 'Qualifica' },
  { x: 2, y: 250, w: 100, t: 'Preventivo' },
  { x: 110, y: 250, w: 100, t: 'CRM' },
  { x: 218, y: 250, w: 100, t: 'Avviso team' },
]
const LINEE = [
  'M160 54V118',
  'M160 164C160 210 52 204 52 250',
  'M160 164V250',
  'M160 164C160 210 268 204 268 250',
]

function Flusso() {
  return (
    <svg className="viz-flow" viewBox="0 0 320 304">
      {LINEE.map((d, i) => (
        <g key={d} style={{ '--i': i }}>
          <path className="viz-line" d={d} pathLength="1" />
          <path className="viz-pulse" d={d} pathLength="1" />
        </g>
      ))}
      {FLUSSO.map((n, i) => (
        <g key={n.t} className="viz-node" style={{ '--i': i }}>
          <rect x={n.x} y={n.y} width={n.w} height="46" rx="10" />
          <circle cx={n.x + 13} cy={n.y + 23} r="3.5" />
          <text x={n.x + 23} y={n.y + 27.5}>{n.t}</text>
        </g>
      ))}
    </svg>
  )
}

function Conversazione() {
  return (
    <div className="viz-chat">
      <div className="viz-head"><i />Assistente · online</div>
      <p className="viz-b viz-b--in" style={{ '--i': 0 }}>Avete posto giovedì pomeriggio?</p>
      <p className="viz-b viz-b--out" style={{ '--i': 1 }}>Sì: alle 15:00 o alle 17:30. Quale preferisce?</p>
      <p className="viz-b viz-b--in" style={{ '--i': 2 }}>17:30, grazie.</p>
      <p className="viz-b viz-b--out" style={{ '--i': 3 }}>Prenotato. Riceverà un promemoria il giorno prima.</p>
      <div className="viz-chip" style={{ '--i': 4 }}>Agenda e CRM aggiornati</div>
    </div>
  )
}

function Sito() {
  return (
    <div className="viz-site">
      <div className="viz-url"><i /><i /><i /><span>latuaazienda.it</span></div>
      <div className="viz-page">
        <div className="viz-block viz-block--h" style={{ '--i': 0 }} />
        <div className="viz-block viz-block--h2" style={{ '--i': 1 }} />
        <div className="viz-block viz-block--btn" style={{ '--i': 2 }}>Prenota</div>
        <div className="viz-funnel">
          {['Visite', 'Contatti', 'Clienti'].map((v, i) => (
            <span key={v} style={{ '--i': i + 3, '--w': `${100 - i * 28}%` }}>{v}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function Gestionale() {
  return (
    <div className="viz-crm">
      <div className="viz-head"><i />Il tuo CRM</div>
      <div className="viz-cols">
        <div><h4>Nuovo</h4><span /><span /></div>
        <div><h4>In trattativa</h4><span /></div>
        <div><h4>Cliente</h4><span /></div>
        <em className="viz-card">Rossi · preventivo</em>
      </div>
      <div className="viz-meter">{[38, 52, 46, 68, 61, 82, 90].map((h, i) => <i key={i} style={{ '--h': `${h}%`, '--i': i }} />)}</div>
    </div>
  )
}

function Presenza() {
  return (
    <div className="viz-media">
      <div className="viz-phone">
        <svg viewBox="0 0 100 100"><circle cx="50" cy="36" r="17" /><path d="M18 92c2-22 16-32 32-32s30 10 32 32" /></svg>
        <div className="viz-wave">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ '--i': i }} />)}</div>
        <small>Il tuo avatar</small>
      </div>
      <div className="viz-cal">
        <h4>Piano editoriale</h4>
        {['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'].map((g, i) => (
          <span key={g} style={{ '--i': i }}><b>{g}</b><i />Programmato</span>
        ))}
      </div>
    </div>
  )
}

const SERVIZI = [
  {
    num: '01', cat: 'Automation', nome: 'Automatizzazioni su misura',
    titolo: 'Il lavoro ripetitivo smette di essere un problema.',
    testo: 'Se si fa a mano e si ripete, si può automatizzare: risposte, preventivi, appuntamenti e collegamento tra i tuoi strumenti.',
    tag: ['Lead generation', 'Preventivi automatici', 'Qualificatore lead'], Viz: Flusso,
  },
  {
    num: '02', cat: 'AI Agents', nome: 'Chatbot e Agente AI',
    titolo: 'Un assistente che gestisce le richieste dei tuoi clienti.',
    testo: 'Risponde e vende per te 24/7. Conosce il tuo business, il tuo brand e i tuoi processi, ed è connesso al tuo WhatsApp o al tuo sito.',
    tag: ['Bot WhatsApp', 'Assistenza 24/7', 'CRM connesso'], Viz: Conversazione,
  },
  {
    num: '03', cat: 'Web & App', nome: 'Siti web e applicazioni',
    titolo: 'Un sito che trasforma le visite in clienti.',
    testo: 'Siti web, landing page e funnel che vendono, e app su misura per il tuo business. Design curato, veloci, pronti a convertire.',
    tag: ['Siti & landing', 'Funnel di vendita', 'App su misura'], Viz: Sito,
  },
  {
    num: '04', cat: 'Software', nome: 'Software su misura',
    titolo: 'Il sistema costruito sul tuo modo di lavorare.',
    testo: 'Il tuo CRM proprietario, pannelli di controllo, strumenti interni e piattaforme che seguono i tuoi processi, non il contrario.',
    tag: ['CRM proprietario', 'Pannelli & dashboard', 'Strumenti interni'], Viz: Gestionale,
  },
  {
    num: '05', cat: 'Content', nome: 'Presenza online, senza il tuo tempo',
    titolo: 'Pubblichi con costanza senza bloccare l’agenda.',
    testo: 'Un avatar AI con il tuo volto, la tua voce e il tuo stile. Strategia, piano editoriale e contenuti li gestiamo noi.',
    tag: ['Avatar AI', 'Piano editoriale', 'Produzione contenuti'], Viz: Presenza,
  },
]

export function Services() {
  const [attivo, setAttivo] = useState(0)
  const [visto, setVisto] = useState({})
  const lista = useRef(null)

  // il capitolo al centro dello schermo decide cosa mostra il pannello a destra
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return
        const i = Number(e.target.dataset.i)
        setAttivo(i)
        setVisto((v) => (v[i] ? v : { ...v, [i]: true }))
      }),
      { rootMargin: '-45% 0px -45% 0px' }
    )
    lista.current.querySelectorAll('[data-i]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="section-pad services" id="automazioni">
      <div className="wrap">
        <div className="svc-head reveal">
          <span className="section-label">02 · Servizi</span>
          <h2>Quello che possiamo fare per <span className="grad-text">te</span>.</h2>
          <p className="svc-subtitle">Qualcosa ti ruba ore o stai perdendo lead? Lo automatizziamo o lo costruiamo su misura. Ci dici cosa serve, ti proponiamo la soluzione.</p>
          <p className="svc-niche">Ideale per studi professionali, cliniche estetiche, agenzie immobiliari e imprenditori a Torino e in tutta Italia: dove un appuntamento perso vale centinaia di euro.</p>
        </div>

        <div className="ed">
          <div className="ed-list" ref={lista}>
            {SERVIZI.map((s, i) => (
              <article key={s.num} className={`ed-item${attivo === i ? ' is-active' : ''}`} data-i={i}>
                <p className="ed-cat"><b>{s.num}</b><i />{s.cat}</p>
                <h3>{s.titolo}</h3>
                <p className="ed-name">{s.nome}</p>
                <p className="ed-text">{s.testo}</p>
                <ul className="ed-tags">{s.tag.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className={`ed-screen ed-screen--inline${visto[i] ? ' is-live' : ''}`} aria-hidden="true"><s.Viz /></div>
              </article>
            ))}
          </div>

          <div className="ed-stage" aria-hidden="true">
            <div className="ed-sticky">
              {SERVIZI.map((s, i) => (
                <div key={s.num} className={`ed-screen${attivo === i ? ' is-live' : ''}`}><s.Viz /></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
