// Dopo la build: scrive in dist una pagina HTML completa per ogni rotta (testo leggibile senza JavaScript,
// meta propri, nessuna dipendenza da un fallback del server) e un 404.html.
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const ssrDir = resolve('dist-ssr')
const { render, PAGES, SITE } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const template = readFileSync(resolve('dist/index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('root vuoto non trovato in dist/index.html')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const sub = (html, re, to) => {
  if (!re.test(html)) throw new Error(`prerender: segnaposto non trovato ${re}`)
  return html.replace(re, () => to)
}

function pageHtml(path) {
  const key = PAGES[path] ? path : '/404'
  const meta = PAGES[key]
  const url = SITE + key
  let html = template.replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`)
  html = sub(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
  html = sub(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(meta.description)}"`)
  html = sub(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`)
  html = sub(html, /<meta name="robots" content="[^"]*"/, `<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow'}"`)
  html = sub(html, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`)
  html = sub(html, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${esc(meta.title)}"`)
  html = sub(html, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(meta.description)}"`)
  html = sub(html, /<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${esc(meta.title)}"`)
  html = sub(html, /<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${esc(meta.description)}"`)
  if (meta.articolo) {
    const a = meta.articolo
    const dati = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: a.titolo,
      description: a.descrizione,
      datePublished: a.data,
      dateModified: a.aggiornato || a.data,
      inLanguage: 'it-IT',
      mainEntityOfPage: url,
      image: `${SITE}/assets/og-image.jpg`,
      author: { '@type': 'Organization', name: 'Visionary', url: SITE },
      publisher: {
        '@type': 'Organization',
        name: 'Visionary',
        logo: { '@type': 'ImageObject', url: `${SITE}/assets/visionary-logo.png` },
      },
      citation: a.fonti.map((f) => f.url),
    }
    const json = JSON.stringify(dati).replace(/</g, '\\u003c')
    html = sub(html, /<\/head>/, `<script type="application/ld+json">${json}</script></head>`)
    html = sub(html, /<meta property="og:type" content="[^"]*"/, '<meta property="og:type" content="article"')
  }
  if (path !== '/') {
    // le FAQ esistono solo in home: il dato strutturato deve corrispondere al contenuto visibile
    html = html.replace(/<script type="application\/ld\+json">(?:(?!<\/script>)[\s\S])*"@type": "FAQPage"[\s\S]*?<\/script>/, '')
  }
  return html
}

const out = []
for (const path of Object.keys(PAGES)) {
  if (path === '/404') {
    writeFileSync(resolve('dist/404.html'), pageHtml('/404'))
    out.push('404.html')
    continue
  }
  const html = pageHtml(path)
  if (path === '/') writeFileSync(resolve('dist/index.html'), html)
  else {
    mkdirSync(resolve('dist' + path), { recursive: true })
    writeFileSync(resolve('dist' + path + '/index.html'), html)
  }
  out.push(path === '/' ? 'index.html' : path.slice(1) + '/index.html')
}
// la sitemap statica contiene le pagine fisse; elenco e articoli si aggiungono qui
const voci = Object.entries(PAGES)
  .filter(([, m]) => m.articolo)
  .map(([path, m]) => [path, m.articolo.aggiornato || m.articolo.data])
const ultima = voci.map(([, d]) => d).sort().at(-1)
const xml = [['/articoli', ultima], ...voci]
  .map(([path, d]) => `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${d}</lastmod>\n  </url>\n`)
  .join('')
const sitemap = resolve('dist/sitemap.xml')
writeFileSync(sitemap, sub(readFileSync(sitemap, 'utf8'), /<\/urlset>/, `${xml}</urlset>`))

rmSync(ssrDir, { recursive: true, force: true })
console.log('prerender ok:', out.join(', '))
