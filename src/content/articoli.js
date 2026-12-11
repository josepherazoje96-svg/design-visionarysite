// Un articolo = un file JSON in ./articoli. Pagine, elenco, sitemap e dati strutturati
// si generano da qui: per pubblicare una notizia basta aggiungere un file.
const file = import.meta.glob('./articoli/*.json', { eager: true, import: 'default' })

export const ARTICOLI = Object.values(file).sort((a, b) => b.data.localeCompare(a.data))

export const dataEstesa = (iso) =>
  new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(iso),
  )
