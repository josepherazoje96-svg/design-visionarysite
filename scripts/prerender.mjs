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
rmSync(ssrDir, { recursive: true, force: true })
console.log('prerender ok:', out.join(', '))
