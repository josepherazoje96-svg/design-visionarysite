// Meta per pagina: usati sia dal browser (usePageMeta) sia dal prerender (scripts/prerender.mjs).
import { ARTICOLI } from './content/articoli'

export const SITE = 'https://visionaryntelligence.com'

export const PAGES = {
  '/': {
    title: 'Visionary | Agenzia AI Torino · Automazione Aziendale e Chatbot',
    description:
      'Agenzia di intelligenza artificiale a Torino. Chatbot WhatsApp, agenti AI e automazioni su misura per cliniche, agenzie immobiliari e PMI. Analisi gratuita.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Visionary',
    description:
      'Informativa privacy di Visionary: quali dati personali raccogliamo, perché li trattiamo e come esercitare i tuoi diritti.',
  },
  '/cookie-policy': {
    title: 'Cookie Policy | Visionary',
    description:
      'Cookie Policy di Visionary: quali cookie e tecnologie simili usa il sito e come gestire le tue preferenze.',
  },
  '/termini-e-condizioni': {
    title: 'Termini e Condizioni | Visionary',
    description:
      'Termini e condizioni di utilizzo del sito e dei servizi di automazione AI di Visionary, agenzia di Torino.',
  },
  '/articoli': {
    title: "Articoli sull'IA per le imprese | Visionary",
    description:
      "Le novità sull'intelligenza artificiale spiegate in italiano semplice per chi ha un'attività: cosa è successo e cosa cambia nel lavoro di tutti i giorni.",
  },
  ...Object.fromEntries(
    ARTICOLI.map((a) => [`/articoli/${a.slug}`, { title: a.titoloPagina, description: a.descrizione, articolo: a }]),
  ),
  '/404': {
    title: 'Pagina non trovata | Visionary',
    description: 'La pagina che cerchi non esiste o è stata spostata. Torna alla home di Visionary.',
    noindex: true,
  },
}
