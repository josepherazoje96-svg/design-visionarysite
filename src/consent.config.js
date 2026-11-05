// Configurazione del consenso cookie.
// Quando attivi Google Analytics o il Meta Pixel, inserisci qui gli ID: partono SOLO dopo il consenso dell'utente.
// Con gli ID vuoti il sito non carica nessuno strumento di tracciamento.
export const CONSENT_CONFIG = {
  gaId: '',      // Google Analytics 4, per esempio 'G-XXXXXXXXXX'
  pixelId: '',   // Meta Pixel, per esempio '123456789012345'
  version: 1,    // incrementalo per chiedere di nuovo la scelta a tutti (per esempio se aggiungi un nuovo strumento)
  months: 6,     // dopo quanti mesi si chiede di nuovo la scelta
}
