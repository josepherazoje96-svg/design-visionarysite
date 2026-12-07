const STEPS = [
  {
    num: '01',
    img: '/assets/story-bar.webp',
    alt: 'Bancone di un bar a notte fonda, con le comande accumulate',
    eyebrow: 'Le origini',
    title: 'Bartender a 18 anni: la prima lezione di sistema',
    body: "A 18 anni, tra studio e lavoro, sceglie l'indipendenza e fa il bartender. Tra decine di clienti e ordini che si sovrappongono capisce che non basta lavorare duro: serve metodo. Dietro quel bancone nascono le basi di Visionary.",
  },
  {
    num: '02',
    img: '/assets/story-logistica.webp',
    alt: 'Magazzino logistico di notte con nastri trasportatori',
    eyebrow: 'La svolta operativa',
    title: 'Amazon: logistica millimetrica su scala',
    body: "Lavorare nell'ecosistema Amazon significa vedere da vicino cosa vuol dire ottimizzare ogni singolo secondo di un processo. Ogni movimento è tracciato, ogni inefficienza è quantificata, ogni costo è visibile. Joseph vede per la prima volta cosa può fare un sistema ben costruito, e decide che questa mentalità deve arrivare alle PMI italiane.",
  },
  {
    num: '03',
    img: '/assets/story-studio.webp',
    alt: 'Piccolo laboratorio di abbigliamento con felpe, buste per le spedizioni e un portatile',
    eyebrow: 'Il primo laboratorio',
    title: "Il brand streetwear: l'automazione per necessità",
    body: "Lanciare un brand richiede di gestire ordini, clienti, fornitori, social e logistica allo stesso tempo, spesso da soli. Joseph non può permettersi un team, quindi costruisce sistemi che lavorano al suo posto. Non per scelta filosofica: per sopravvivenza. Funziona. E realizza che quello che ha costruito per sé stesso è esattamente quello di cui hanno bisogno migliaia di imprenditori italiani.",
  },
  {
    num: '04',
    img: '/assets/story-visionary.webp',
    alt: 'Una sala scura in cui linee di luce ordinate convergono in una sola struttura',
    eyebrow: 'Oggi',
    title: 'Visionary: infrastrutture intelligenti per imprenditori ambiziosi',
    body: "Visionary nasce per portare la stessa mentalità operativa di Amazon alle PMI italiane. Non vendiamo tool no-code o prompt di ChatGPT. Costruiamo infrastrutture intelligenti: sistemi che pensano, reagiscono e scalano. Così tu puoi tornare a fare l'imprenditore invece del data-entry manager della tua stessa azienda.",
    now: true,
  },
]

export function Founder() {
  return (
    <section className="founder" id="fondatore">
      <div className="wrap section-pad founder-intro">
        <div className="sec-head reveal">
          <span className="section-label">Il fondatore</span>
          <h2>
            Dalla logistica di Amazon alla <span className="grad-text">libertà di Visionary</span>.
          </h2>
          <p className="founder-sub">
            Visionary non nasce da un corso online o da un'idea teorica. Nasce dall'esigenza reale
            di un imprenditore che ha vissuto il caos operativo sulla propria pelle, e ha trovato
            il modo di uscirne.
          </p>
        </div>
      </div>

      <ol className="film">
        {STEPS.map((step) => (
          <li className={`film-scene reveal${step.now ? ' film-scene--now' : ''}`} key={step.num}>
            <img className="film-img" src={step.img} alt={step.alt} width="1920" height="1080" loading="lazy" decoding="async" />
            <div className="wrap film-inner">
              <div className="film-copy">
                <p className="film-chapter"><b>Capitolo {step.num}</b><i />{step.eyebrow}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                {step.now && <a href="#prezzi" className="btn btn-white founder-cta">Richiedi l'analisi gratuita</a>}
              </div>
              {step.now && (
                <figure className="film-portrait">
                  <img src="/assets/founder.webp" width="800" height="1433" loading="lazy" decoding="async" alt="Joseph, fondatore di Visionary" />
                  <figcaption>Joseph · Fondatore</figcaption>
                </figure>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
