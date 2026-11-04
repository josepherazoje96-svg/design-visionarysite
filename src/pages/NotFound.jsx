import { Link } from 'react-router-dom'
import { LegalLayout } from '../components/LegalLayout'

export default function NotFound() {
  return (
    <LegalLayout eyebrow="Errore 404" title="Pagina non trovata">
      <section className="legal-section">
        <p>
          La pagina che cerchi non esiste o è stata spostata. Puoi tornare alla home e ripartire da lì.
        </p>
        <p style={{ marginTop: '28px' }}>
          <Link to="/" className="btn btn-white btn-lg">Torna alla home</Link>
        </p>
      </section>
    </LegalLayout>
  )
}
