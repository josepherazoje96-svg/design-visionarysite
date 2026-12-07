---
name: Visionary
description: Sistema visivo del sito di Visionary (agenzia AI a Torino che automatizza il lavoro ripetitivo di PMI). Nero profondo, bianco sporco, un solo accento ciano che significa "il sistema sta lavorando". Ogni sezione è uno strumento diverso dello stesso prodotto.
sources:
  - codice del sito (src/styles, src/components), dicembre 2026
  - palette e regola 80/15/5 indicate da Joseph, 2026-12-07
  - ~/.fabrica/config.json (colori e tono di marca)
colors:
  canvas: "#000000"
  surface-1: "#0A0A0B"
  surface-2: "#141416"
  hairline: "#27272A"
  ink: "#FAFAFA"
  ink-body: "#A1A1AA"
  ink-muted: "#8B8B94"
  accent: "#00F2FF"
  data-secondary: "#1D4ED8"
  accent-gradient: "linear-gradient(100deg, #00F2FF 0%, #2F7BFF 100%)"
typography:
  stack-display: "'Manrope Variable', 'Helvetica Neue', Arial, sans-serif"
  stack-body: "'Manrope Variable', 'Helvetica Neue', Arial, sans-serif"
  stack-numbers: "'Space Grotesk Variable', 'Manrope Variable', sans-serif"
  stack-mono: "'JetBrains Mono', ui-monospace, monospace"
rules:
  proporzione: "80% neutri, 15% elementi grafici, 5% accento"
  contrasto: "testo piccolo mai sotto #8B8B94 su nero (6,22:1)"
---

# Firma

**Il sito mostra il prodotto mentre lavora.** Ogni sezione è un pannello di un software: una simulazione, una dashboard, un documento, un flusso a nodi. Se togli il logo, si riconosce perché le cose si collegano e si accendono davanti a te, in ciano, su pannelli neri con bordi di 1px.

# Colore

| Colore | Contrasto misurato | Dove SÌ | Dove MAI |
|---|---|---|---|
| Ciano `#00F2FF` | 15,14 su nero · 1,33 su bianco | Stato attivo (nodo acceso, risposta dell'assistente), la cifra della perdita, una parola chiave per titolo, bagliore al passaggio sulle CTA | Etichette decorative, sfondi estesi, **testo su superfici chiare** |
| Blu scuro `#1D4ED8` | grafica, non testo | Seconda serie dei grafici (ore sprecate), riempimenti | Testo |
| Viola `#7000FF` | 3,13 su nero | Solo luci di sfondo e barra di scorrimento | Grafici, testo |
| Bianco `#FAFAFA` | 20,12 su nero | Titoli, numeri, pulsante principale | |
| Grigio `#A1A1AA` | 8,19 su nero | Testo corrente | |
| Grigio `#8B8B94` | 6,22 su nero | Didascalie | Testo su fondo chiaro |
| Grigio tecnico `#27272A` | 1,41 su nero | Bordi, griglie, binari | Testo |
| Rosso `#F87171` | | Solo errori e "cliente perso" | Decorazione |

**Sfumatura ciano → blu** (scelta di Joseph, 2026-12-07: la preferisce al ciano pieno). Va su: parole chiave dei titoli, numeri in alto, cifre dei casi, cifra della perdita. Non sui testi piccoli né sulle superfici chiare.

# Identità di sezione

| Sezione | Identità | Movimento |
|---|---|---|
| Numeri | Tre tessere piccole, sempre in fila (anche su telefono) | Conteggio progressivo |
| 01 Problema | Sistema operativo: due chat, orologio, nodi, linea del tempo trascinabile. **È il picco della pagina** | Messaggi che arrivano, nodi che si collegano |
| Calcolatore | Dashboard finanziaria + report su foglio chiaro (unica superficie chiara) | Cifre che scorrono, barre che si ridisegnano |
| 02 Servizi | Editoriale: titoli grandi a sinistra, uno schermo fisso a destra | Lo schermo cambia con lo scroll |
| 03 Processo | Linea di montaggio su carta tecnica | La linea collega i quattro passi |
| 04 Casi | La cifra domina | Problema → Soluzione, schede impilate anche sul telefono |
| Storia | Quattro scene cinematografiche a tutta larghezza | Zoom lento |
| Navbar | Opaca solo dopo lo scroll | |

# Forme

- Raggi: 20px pannelli, 10–14px campi e messaggi, pillola per i pulsanti, 6px il report.
- Profondità: bordo 1px + luce sul bordo superiore + ombra bassa. Niente vetro decorativo nei pannelli.
- Mono solo per dati, orari ed etichette di sistema.

# Prohibido

- Aloni neon sul testo, sfumature viola-blu nei titoli.
- Il blu `#2F7BFF` da solo: esiste solo dentro la sfumatura e nelle luci di sfondo.
- Griglie di tre schede identiche per presentare i servizi.
- Ciano sparso su dettagli che non indicano uno stato o un dato.
- Numeri, testimonianze o loghi inventati.
- Animazioni che non spiegano nulla. Con "riduci movimento" attivo tutto è leggibile da fermo.

# Voce

Seconda persona singolare, frasi brevi, diretta. Niente "rivoluzionario", "incredibile", "scalare senza limiti".

## Una sola CTA

Ogni pulsante o link che porta al form dice **"Richiedi l'analisi gratuita"** (scelta di Joseph, 2026-12-07). Niente varianti.
