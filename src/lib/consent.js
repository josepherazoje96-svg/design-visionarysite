import { CONSENT_CONFIG } from '../consent.config'

const KEY = 'vis_consent'
export const OPEN_EVENT = 'vis:open-cookie-prefs'

const GA_RE = /^G-[A-Z0-9]{4,20}$/i
const PIXEL_RE = /^\d{8,20}$/
const isBrowser = typeof window !== 'undefined'

// Firma degli strumenti attivi: se se ne aggiunge o toglie uno, le scelte già date non valgono più
// (un consenso dato prima che lo strumento esistesse non è informato) e il banner si ripresenta.
const firmaStrumenti = () => (CONSENT_CONFIG.gaId ? 'ga' : '') + '|' + (CONSENT_CONFIG.pixelId ? 'px' : '')

// Legge la scelta salvata. Se manca, è di una versione vecchia, è scaduta o riguarda altri strumenti, restituisce null (il banner si mostra).
export function readConsent() {
  if (!isBrowser) return null
  try {
    const c = JSON.parse(window.localStorage.getItem(KEY) || 'null')
    if (!c || c.v !== CONSENT_CONFIG.version || c.s !== firmaStrumenti()) return null
    const durata = CONSENT_CONFIG.months * 30 * 24 * 3600 * 1000
    if (Date.now() - Number(c.ts || 0) > durata) return null
    return { analytics: !!c.analytics, marketing: !!c.marketing, ts: c.ts }
  } catch (_) {
    return null
  }
}

let gaCaricato = false
let pixelCaricato = false

function caricaGA(id) {
  if (gaCaricato || !GA_RE.test(id)) return
  gaCaricato = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function () { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', id)
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id)
  document.head.appendChild(s)
}

function caricaPixel(id) {
  if (pixelCaricato || !PIXEL_RE.test(id)) return
  pixelCaricato = true
  if (window.fbq) return
  const n = (window.fbq = function () {
    if (n.callMethod) n.callMethod.apply(n, arguments)
    else n.queue.push(arguments)
  })
  if (!window._fbq) window._fbq = n
  n.push = n
  n.loaded = true
  n.version = '2.0'
  n.queue = []
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(s)
  window.fbq('init', id)
  window.fbq('track', 'PageView')
}

// Carica solo gli strumenti per cui c'è il consenso E un ID configurato.
function caricaStrumenti({ analytics, marketing }) {
  if (!isBrowser) return
  if (analytics && CONSENT_CONFIG.gaId) caricaGA(CONSENT_CONFIG.gaId)
  if (marketing && CONSENT_CONFIG.pixelId) caricaPixel(CONSENT_CONFIG.pixelId)
}

// Cancella i cookie di tracciamento noti (se il consenso viene revocato)
export function cancellaCookieTracciamento() {
  if (!isBrowser) return
  const host = window.location.hostname
  const base = host.split('.').slice(-2).join('.')
  const domini = ['', host, '.' + host, '.' + base]
  document.cookie.split(';').forEach((c) => {
    const nome = c.split('=')[0].trim()
    if (!/^(_ga|_gid|_gat|_gcl_|_fbp|_fbc)/.test(nome)) return
    domini.forEach((d) => {
      document.cookie = nome + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '')
    })
  })
}

// Da chiamare all'avvio: se l'utente aveva già acconsentito, riattiva gli strumenti scelti.
export function initConsent() {
  const c = readConsent()
  if (c) caricaStrumenti(c)
}

export function saveConsent({ analytics, marketing }) {
  const prima = readConsent()
  try {
    window.localStorage.setItem(KEY, JSON.stringify({
      v: CONSENT_CONFIG.version, s: firmaStrumenti(), ts: Date.now(), analytics: !!analytics, marketing: !!marketing,
    }))
  } catch (_) { /* senza storage la scelta vale solo per questa visita */ }
  const revocato = prima && ((prima.analytics && !analytics) || (prima.marketing && !marketing))
  if (revocato) {
    // uno strumento già attivo non si può "scaricare": si cancellano i cookie e si ricarica la pagina
    cancellaCookieTracciamento()
    window.location.reload()
    return
  }
  caricaStrumenti({ analytics, marketing })
}

export function openCookiePrefs() {
  if (isBrowser) window.dispatchEvent(new CustomEvent(OPEN_EVENT))
}
