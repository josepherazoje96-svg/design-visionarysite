import { useEffect } from 'react'
import { PAGES, SITE } from '../seo'

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

// Aggiorna title, description, canonical e anteprime social quando si cambia pagina
// (il sito è una SPA: l'HTML iniziale è già giusto per ogni pagina grazie al prerender).
export function usePageMeta(rawPath) {
  // /privacy-policy/ e /privacy-policy sono la stessa pagina
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath
  useEffect(() => {
    const page = PAGES[path] || PAGES['/404']
    const url = SITE + (PAGES[path] ? path : '/404')
    document.title = page.title
    setMeta('meta[name="description"]', 'content', page.description)
    setMeta('link[rel="canonical"]', 'href', url)
    setMeta('meta[name="robots"]', 'content', page.noindex ? 'noindex, follow' : 'index, follow')
    setMeta('meta[property="og:title"]', 'content', page.title)
    setMeta('meta[property="og:description"]', 'content', page.description)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[name="twitter:title"]', 'content', page.title)
    setMeta('meta[name="twitter:description"]', 'content', page.description)
  }, [path])
}
