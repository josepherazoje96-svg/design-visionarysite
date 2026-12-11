import { useParams } from 'react-router-dom'
import { ArticleLayout } from '../components/ArticleLayout'
import { ARTICOLI, dataEstesa } from '../content/articoli'
import NotFound from './NotFound'

export default function Article() {
  const { slug } = useParams()
  const articolo = ARTICOLI.find((a) => a.slug === slug)
  if (!articolo) return <NotFound />

  return (
    <ArticleLayout>
      <article>
        <header className="legal-header">
          <span className="section-label">Articoli</span>
          <h1 className="legal-title">{articolo.titolo}</h1>
          <p className="legal-updated">
            <time dateTime={articolo.data}>{dataEstesa(articolo.data)}</time> · Visionary
          </p>
        </header>

        <div className="legal-body">
          <p className="article-lead">{articolo.intro}</p>

          {articolo.sezioni.map((s) => (
            <section key={s.titolo} className="legal-section">
              <h2>{s.titolo}</h2>
              {s.paragrafi?.map((p) => <p key={p}>{p}</p>)}
              {s.punti && (
                <ul>
                  {s.punti.map((p) => <li key={p}>{p}</li>)}
                </ul>
              )}
              {s.nota && <p className="legal-note">{s.nota}</p>}
            </section>
          ))}

          <section className="legal-section">
            <h2>Vuoi capire da dove partire?</h2>
            <p>
              In un'analisi gratuita guardiamo insieme dove perdi più tempo e quali passaggi si possono automatizzare.{' '}
              <a className="legal-inline-link" href="/#prezzi">Richiedi l'analisi gratuita</a>.
            </p>
          </section>

          <section className="legal-section">
            <h2>Fonti</h2>
            <ul>
              {articolo.fonti.map((f) => (
                <li key={f.url}>
                  <a className="legal-inline-link" href={f.url} target="_blank" rel="noopener noreferrer">{f.nome}</a>
                </li>
              ))}
            </ul>
            <p className="legal-note">
              Testo preparato con l'aiuto dell'intelligenza artificiale a partire dalle fonti indicate.
            </p>
          </section>
        </div>
      </article>
    </ArticleLayout>
  )
}
