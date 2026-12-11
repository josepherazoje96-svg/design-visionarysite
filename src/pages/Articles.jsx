import { Link } from 'react-router-dom'
import { ArticleLayout } from '../components/ArticleLayout'
import { ARTICOLI, dataEstesa } from '../content/articoli'

export default function Articles() {
  return (
    <ArticleLayout>
      <header className="legal-header">
        <span className="section-label">Articoli</span>
        <h1 className="legal-title">Novità sull'intelligenza artificiale per chi ha un'attività</h1>
        <p className="article-lead">
          Le notizie che contano, spiegate in italiano semplice: cosa è successo e cosa cambia per il tuo lavoro.
        </p>
      </header>

      <ul className="legal-body article-list">
        {ARTICOLI.map((a) => (
          <li key={a.slug}>
            <Link to={`/articoli/${a.slug}`} className="article-card">
              <time dateTime={a.data}>{dataEstesa(a.data)}</time>
              <h2>{a.titolo}</h2>
              <p>{a.descrizione}</p>
            </Link>
          </li>
        ))}
      </ul>
    </ArticleLayout>
  )
}
