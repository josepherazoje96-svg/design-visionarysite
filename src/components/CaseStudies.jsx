import { useEffect, useState } from 'react'
import { reducedMotion, useInView } from '../hooks/useInView'

const CASI = [
  {
    azienda: 'Studio Dentistico', metrica: '−80%', sub: "no-show dopo l'automazione",
    problema: 'Il 30–40% degli appuntamenti saltava senza preavviso. La segreteria passava ore a richiamare i pazienti.',
    soluzione: 'Sequenza automatica di conferma e reminder via WhatsApp: nessun intervento manuale, zero dimenticanze.',
  },
  {
    azienda: 'Clinica Estetica', metrica: '14h', sub: 'risparmiate a settimana su burocrazia e follow-up',
    problema: 'Ogni paziente richiedeva inserimento manuale: cartella, modulo di consenso, reminder pre-procedura e follow-up post-trattamento. La segreteria gestiva tutto a mano.',
    soluzione: 'Flusso automatizzato dalla prenotazione: modulo anamnestico inviato in anticipo via WhatsApp, reminder 48h e 2h prima della procedura, follow-up post-trattamento per raccogliere feedback e proporre il prossimo appuntamento.',
  },
  {
    azienda: 'Agenzia Immobiliare', metrica: '3×', sub: 'lead lavorati con lo stesso team',
    problema: 'I lead arrivavano da più canali e venivano persi o seguiti in ritardo. Nessuna sequenza definita di follow-up.',
    soluzione: 'Assistente AI che qualifica ogni richiesta, risponde entro 2 minuti e attiva il follow-up giusto in base al profilo del lead.',
  },
  {
    azienda: 'Imprenditore / Personal Brand', metrica: '0h', sub: 'passate davanti alla telecamera ogni settimana',
    problema: "Costruire autorevolezza online richiede tempo: idee da trovare, video da registrare, contenuti da pianificare. Per molti imprenditori la creazione di contenuti diventa l'ultima priorità.",
    soluzione: 'Creiamo una versione digitale di te, capace di comunicare con il tuo volto, la tua voce e il tuo stile. Ci occupiamo di strategia, calendario editoriale e idee contenuto, così pubblichi con continuità senza bloccare la tua agenda.',
  },
]

function Caso({ caso, k }) {
  const [ref, inView] = useInView(0.7)
  const [dopo, setDopo] = useState(false)
  const [toccato, setToccato] = useState(false)

  // dopo il tempo di leggere il problema, la scheda passa da sola alla soluzione (una volta)
  useEffect(() => {
    if (!inView || toccato || dopo || reducedMotion()) return
    const id = setTimeout(() => setDopo(true), 4500)
    return () => clearTimeout(id)
  }, [inView, toccato, dopo])

  const scegli = (v) => () => {
    setToccato(true)
    setDopo(v)
  }

  return (
    <article className={`case${dopo ? ' is-after' : ''}`} style={{ '--k': k }} ref={ref}>
      <div>
        <span className="c-co">{caso.azienda}</span>
        <div className="metric">{caso.metrica}</div>
        <span className="metric-sub">{caso.sub}</span>
      </div>
      <div className="case-body">
        <div className="case-switch" role="group" aria-label={`${caso.azienda}: problema o soluzione`}>
          <button type="button" aria-pressed={!dopo} onClick={scegli(false)}>Problema</button>
          <button type="button" aria-pressed={dopo} onClick={scegli(true)}>Soluzione</button>
        </div>
        <div className="case-panels">
          <p className="case-before">{caso.problema}</p>
          <p className="case-after">{caso.soluzione}</p>
        </div>
      </div>
    </article>
  )
}

export function CaseStudies() {
  return (
    <section className="section-pad" id="casi">
      <div className="wrap">
        <div className="sec-head reveal">
          <span className="section-label">04 · Casi studio</span>
          <h2>4 casi. <span className="grad-text">Risultati misurabili</span>. Niente stime.</h2>
        </div>

        <div className="cases">
          {CASI.map((c, i) => <Caso key={c.azienda} caso={c} k={i} />)}
        </div>

        <div className="cases-cta reveal">
          <p className="cases-cta-eyebrow">Appuntamenti persi. Ore sprecate sul gestionale. Lead che non rispondono. Contenuti che non escono mai.</p>
          <a href="#prezzi" className="btn btn-white btn-lg">
            Sì, lo voglio anche per la mia azienda →
          </a>
          <p className="cases-cta-sub">Diagnosi gratuita · Risposta entro 24h · Zero impegno</p>
        </div>
      </div>
    </section>
  )
}
