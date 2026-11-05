import { Link } from 'react-router-dom'
import { LegalLayout } from '../components/LegalLayout'
import { CONSENT_CONFIG } from '../consent.config'
import { openCookiePrefs } from '../lib/consent'

// Le parti su Google Analytics e Meta Pixel compaiono solo se gli ID sono configurati in src/consent.config.js:
// così il testo descrive sempre gli strumenti realmente presenti sul Sito.
const GA = Boolean(CONSENT_CONFIG.gaId)
const PIXEL = Boolean(CONSENT_CONFIG.pixelId)
const TERZE_PARTI = GA || PIXEL

function Preferenze({ children }) {
  return (
    <button type="button" className="legal-inline-link legal-btn-link" onClick={openCookiePrefs}>
      {children}
    </button>
  )
}

export default function CookiePolicy() {
  return (
    <LegalLayout eyebrow="Note legali" title="Cookie Policy" updated="05-11-2026">
      <section className="legal-section">
        <p>
          La presente Cookie Policy descrive i cookie e le tecnologie simili (di seguito, "cookie")
          utilizzati sul sito visionaryntelligence.com (il "Sito"), gestito da Rodriguez Joseph Erazo
          ("Visionary", il "Titolare"), con sede in Torino (TO), Italia, P.IVA 13114770012.
        </p>
        <p>
          Per qualsiasi informazione sul trattamento dei dati personali effettuato dal Titolare,
          può consultare la nostra{' '}
          <Link to="/privacy-policy" className="legal-inline-link">Privacy Policy</Link>. Per
          contattarci: visionary.iasolution@gmail.com – 3489015733 / 3793104418.
        </p>
      </section>

      <section className="legal-section">
        <h2>1. Cosa sono i cookie e le tecnologie simili</h2>
        <p>
          I cookie sono piccoli file di testo che i siti visitati inviano al dispositivo
          dell'utente (computer, smartphone, tablet) dove vengono memorizzati per essere poi
          ritrasmessi agli stessi siti alla visita successiva. Le tecnologie "simili" comprendono
          pixel tag, SDK, web beacon, fingerprinting e la memoria locale del browser (local/session
          storage), che permette di salvare piccole informazioni nel dispositivo dell'utente senza
          utilizzare cookie. Per la disciplina applicabile, tutte queste tecnologie sono trattate
          allo stesso modo e, nel resto del documento, sono indicate con il termine "cookie" quando
          non è necessario distinguerle.
        </p>
      </section>

      <section className="legal-section">
        <h2>2. Titolare e contatti</h2>
        <ul>
          <li><b>Titolare del trattamento:</b> Rodriguez Joseph Erazo</li>
          <li><b>Email:</b> visionary.iasolution@gmail.com</li>
          <li><b>Telefono:</b> 3489015733 / 3793104418</li>
          <li><b>Dominio:</b> visionaryntelligence.com</li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>3. Quadro normativo</h2>
        <p>
          La presente informativa è resa ai sensi dell'art. 13 del Regolamento (UE) 2016/679
          ("GDPR"), dell'art. 122 del D.Lgs. 196/2003 (Codice in materia di protezione dei dati
          personali), che recepisce l'art. 5, par. 3, della Direttiva 2002/58/CE (c.d. "ePrivacy"),
          e delle "Linee guida cookie e altri strumenti di tracciamento" del Garante per la
          protezione dei dati personali del 10 giugno 2021 (provvedimento n. 231).
        </p>
      </section>

      <section className="legal-section">
        <h2>4. Cosa utilizza oggi il Sito</h2>

        <h3>Cookie</h3>
        <p>
          Il Sito <b>non installa cookie</b> nel dispositivo dell'utente.
        </p>

        <h3>Memoria locale del browser</h3>
        <p>
          Per funzionare, il Sito salva alcune brevi informazioni tecniche nella memoria locale
          (localStorage) del browser. Sono descritte una per una nel capitolo 8. Non contengono dati
          identificativi dell'utente (nome, email, telefono o simili), non vengono trasmesse al
          Titolare e restano nel dispositivo fino alla scadenza indicata o alla loro cancellazione.
        </p>

        <h3>Strumenti di terze parti</h3>
        {TERZE_PARTI ? (
          <p>
            Il Sito può utilizzare, <b>solo previo consenso dell'utente</b>, gli strumenti di terze
            parti indicati al capitolo 10. Senza consenso, tali strumenti non vengono caricati e non
            comunicano alcun dato ai rispettivi fornitori.
          </p>
        ) : (
          <p>
            Al momento il Sito <b>non utilizza strumenti di analisi o di marketing di terze parti</b>{' '}
            (come Google Analytics o Meta Pixel) e non incorpora contenuti di terze parti che
            installino cookie (ad esempio video, mappe, widget o pulsanti social). I caratteri
            tipografici, le immagini e i video sono forniti direttamente dal Sito. Se questi
            strumenti verranno attivati, la presente informativa sarà aggiornata e il consenso
            dell'utente sarà richiesto prima di qualsiasi utilizzo.
          </p>
        )}

        <h3>Collegamenti a pagine esterne</h3>
        <p>
          Il Sito contiene collegamenti a pagine esterne (ad esempio la pagina di prenotazione di
          una chiamata). Una volta aperte, tali pagine sono gestite dai rispettivi titolari e
          possono utilizzare cookie propri, sui quali il Titolare non ha controllo: si rinvia alle
          relative informative.
        </p>
      </section>

      <section className="legal-section">
        <h2>5. Tipologie di cookie</h2>

        <h3>Cookie e strumenti tecnici (necessari)</h3>
        <p>
          Sono indispensabili per il funzionamento del Sito e per fornire il servizio richiesto
          dall'utente: ad esempio ricordare la scelta sul consenso cookie o limitare l'invio ripetuto
          dei moduli di contatto a protezione del Sito da abusi. Non richiedono il consenso
          dell'utente.
        </p>

        <h3>Cookie di preferenza / funzionali</h3>
        <p>
          Consentono di ricordare scelte dell'utente non necessarie al servizio (ad esempio lingua o
          layout). <b>Il Sito non ne utilizza.</b>
        </p>

        <h3>Cookie statistici / analitici</h3>
        <p>
          Servono a misurare il traffico e le prestazioni del Sito.{' '}
          {GA ? (
            <>
              Il Sito utilizza <b>Google Analytics 4 (GA4)</b>, fornito da Google Ireland Limited, che
              viene attivato soltanto previo consenso (vedi capitolo 10).
            </>
          ) : (
            <b>Il Sito non ne utilizza al momento.</b>
          )}{' '}
          Poiché questi strumenti, se forniti da terze parti, possono consentire di ricondurre le
          informazioni raccolte a un utente o a un dispositivo, il Titolare li subordina in ogni caso
          al consenso preventivo.
        </p>

        <h3>Cookie di marketing e profilazione</h3>
        <p>
          Servono a misurare l'efficacia delle campagne pubblicitarie e, se previsto, a mostrare
          pubblicità personalizzata.{' '}
          {PIXEL ? (
            <>
              Il Sito utilizza il <b>Meta Pixel</b>, fornito da Meta Platforms Ireland Limited
              (Facebook e Instagram), che viene attivato soltanto previo consenso (vedi capitolo 10).
            </>
          ) : (
            <b>Il Sito non ne utilizza al momento.</b>
          )}
        </p>

        {TERZE_PARTI && (
          <p className="legal-note">
            Nota: gli strumenti di terze parti possono trattare dati (ad esempio indirizzo IP,
            identificatori online, eventi di navigazione) anche al di fuori del Sito. Maggiori
            dettagli sono nelle informative dei rispettivi fornitori.
          </p>
        )}
      </section>

      <section className="legal-section">
        <h2>6. Base giuridica</h2>
        <ul>
          <li>
            <b>Strumenti tecnici:</b> non richiedono il consenso (art. 122, comma 1, D.Lgs.
            196/2003). Il trattamento si fonda sull'esecuzione di misure tecniche necessarie
            all'erogazione del servizio richiesto (art. 6.1.b GDPR) e sul legittimo interesse del
            Titolare al funzionamento e alla sicurezza del Sito (art. 6.1.f GDPR).
          </li>
          <li>
            <b>Strumenti analitici e di marketing (se attivi):</b> consenso dell'utente (art. 6.1.a
            GDPR e art. 122, comma 1, D.Lgs. 196/2003), espresso tramite il banner o, in seguito,
            tramite il link "Gestisci cookie".
          </li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>7. Chi installa i cookie (prima parte e terze parti)</h2>
        <ul>
          <li>
            <b>Prima parte:</b> strumenti installati direttamente dal Sito visionaryntelligence.com.
            Sono gli unici attualmente presenti.
          </li>
          <li>
            <b>Terze parti:</b> strumenti installati da fornitori diversi dal Titolare.{' '}
            {TERZE_PARTI
              ? 'Questi soggetti operano come autonomi titolari del trattamento, secondo le rispettive informative.'
              : 'Al momento non ne sono presenti.'}
          </li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>8. Elenco dettagliato</h2>
        <p>
          Le tabelle elencano tutto ciò che il Sito salva nel dispositivo dell'utente. Per gli
          strumenti di terze parti (se attivi) i nomi e le durate dipendono dai fornitori e possono
          variare nel tempo.
        </p>

        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Dove</th>
                <th>Finalità</th>
                <th>Tipologia</th>
                <th>Durata</th>
                <th>Parte</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>vis_consent</td>
                <td>Memoria locale (localStorage)</td>
                <td>
                  Ricorda la scelta fatta nel banner: data, versione e consenso o rifiuto per
                  analitici e marketing
                </td>
                <td>Tecnico</td>
                <td>6 mesi, poi la scelta viene richiesta di nuovo</td>
                <td>Prima</td>
              </tr>
              <tr>
                <td>audit_last</td>
                <td>Memoria locale (localStorage)</td>
                <td>
                  Memorizza l'ora dell'ultimo invio del modulo "analisi gratuita" per impedire invii
                  ripetuti ravvicinati (limite di uno al minuto)
                </td>
                <td>Tecnico</td>
                <td>Fino alla cancellazione dei dati del Sito dal browser</td>
                <td>Prima</td>
              </tr>
              <tr>
                <td>roi_last</td>
                <td>Memoria locale (localStorage)</td>
                <td>
                  Memorizza l'ora dell'ultimo invio del modulo di richiesta del report del
                  calcolatore ROI, per lo stesso scopo anti-abuso
                </td>
                <td>Tecnico</td>
                <td>Fino alla cancellazione dei dati del Sito dal browser</td>
                <td>Prima</td>
              </tr>
              {GA && (
                <>
                  <tr>
                    <td>_ga</td>
                    <td>Cookie</td>
                    <td>Distingue gli utenti per le statistiche sulle visite</td>
                    <td>Analitico</td>
                    <td>2 anni</td>
                    <td>Terza (Google)</td>
                  </tr>
                  <tr>
                    <td>_ga_&lt;ID-flusso&gt;</td>
                    <td>Cookie</td>
                    <td>Mantiene lo stato della sessione</td>
                    <td>Analitico</td>
                    <td>2 anni</td>
                    <td>Terza (Google)</td>
                  </tr>
                </>
              )}
              {PIXEL && (
                <>
                  <tr>
                    <td>_fbp</td>
                    <td>Cookie</td>
                    <td>Identifica il browser per misurare l'efficacia delle campagne</td>
                    <td>Marketing</td>
                    <td>3 mesi</td>
                    <td>Terza (Meta)</td>
                  </tr>
                  <tr>
                    <td>_fbc</td>
                    <td>Cookie</td>
                    <td>Collega la visita a un clic su un annuncio</td>
                    <td>Marketing</td>
                    <td>3 mesi</td>
                    <td>Terza (Meta)</td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>

        {TERZE_PARTI && (
          <p className="legal-note">
            Nota: i fornitori possono utilizzare ulteriori identificatori sui propri domini
            (ad esempio facebook.com o google.com). I dati sono indicativi e possono variare con
            gli aggiornamenti dei servizi.
          </p>
        )}
      </section>

      <section className="legal-section">
        <h2>9. Come funziona il consenso</h2>
        <p>Alla prima visita compare un banner che permette di:</p>
        <ul>
          <li><b>accettare</b> tutti gli strumenti non necessari;</li>
          <li><b>rifiutare</b> tutti gli strumenti non necessari, con la stessa evidenza e semplicità;</li>
          <li><b>personalizzare</b> la scelta per categoria (analitici, marketing).</li>
        </ul>
        <p>Il Titolare garantisce che:</p>
        <ul>
          <li>l'accesso al Sito non è subordinato all'accettazione dei cookie;</li>
          <li>nel banner non ci sono caselle preselezionate: le categorie non necessarie sono disattivate fino a una scelta dell'utente;</li>
          <li>lo scorrimento della pagina o la prosecuzione della navigazione non costituiscono consenso;</li>
          <li>gli strumenti per cui è richiesto il consenso non vengono caricati prima che l'utente lo abbia espresso;</li>
          <li>la scelta è conservata per 6 mesi, salvo modifiche degli strumenti utilizzati o della presente informativa, nel qual caso viene richiesta di nuovo.</li>
        </ul>
        <p>
          <b>Revoca o modifica della scelta.</b> Può cambiare idea in qualsiasi momento, con la
          stessa facilità con cui ha acconsentito, dal link "Gestisci cookie" presente nel piè di
          pagina di ogni pagina del Sito, oppure da qui: <Preferenze>Gestisci le preferenze cookie</Preferenze>.
          Se revoca un consenso già dato, il Sito cancella i cookie di tracciamento corrispondenti e
          ricarica la pagina.
        </p>
      </section>

      {TERZE_PARTI && (
        <section className="legal-section">
          <h2>10. Servizi di terze parti</h2>
          {/* Verificare con il consulente al momento dell'attivazione: impostazioni di conservazione dati, User-ID, segnali Google,
              opzioni di localizzazione UE, eventuali eventi di conversione inviati e uso per remarketing/pubblici personalizzati. */}

          {GA && (
            <>
              <h3>10.1 Google Analytics 4 · Google Ireland Limited</h3>
              <p>
                Utilizzato, previo consenso alla categoria "Analitici", per raccogliere statistiche
                sull'utilizzo del Sito (pagine visitate, interazioni, durata delle visite). Non viene
                caricato finché l'utente non acconsente. Per le caratteristiche del trattamento
                effettuato da Google si rinvia alla relativa informativa. In alternativa alla revoca
                dal Sito, è possibile utilizzare il componente aggiuntivo di opt-out per i browser
                messo a disposizione da Google.
              </p>
            </>
          )}

          {PIXEL && (
            <>
              <h3>{GA ? '10.2' : '10.1'} Meta Pixel · Meta Platforms Ireland Limited</h3>
              <p>
                Utilizzato, previo consenso alla categoria "Marketing", per misurare le conversioni
                e l'efficacia delle campagne pubblicitarie su Facebook e Instagram. Non viene
                caricato finché l'utente non acconsente. Le preferenze sugli annunci possono essere
                gestite anche dal proprio account sulle piattaforme Meta.
              </p>
            </>
          )}

          <p className="legal-note">
            Trasferimenti: i fornitori indicati hanno sede nell'Unione Europea (Irlanda) ma possono
            trattare dati anche fuori dallo Spazio Economico Europeo; in tal caso il trasferimento
            avviene secondo le garanzie previste dal Capo V del GDPR (ad esempio decisione di
            adeguatezza o clausole contrattuali standard), come descritto nelle rispettive
            informative.
          </p>
        </section>
      )}

      <section className="legal-section">
        <h2>{TERZE_PARTI ? '11' : '10'}. Come gestire i cookie dal browser</h2>
        <p>
          Può impostare, bloccare o cancellare i cookie e i dati dei siti anche tramite le
          preferenze del Suo browser. La cancellazione dei dati del Sito dal browser elimina anche
          le informazioni salvate nella memoria locale descritte nel capitolo 8. La disabilitazione
          degli strumenti tecnici può compromettere alcune funzioni del Sito.
        </p>
        <ul>
          <li>
            <b>Chrome:</b> Impostazioni → Privacy e sicurezza → Cookie e altri dati dei siti →
            selezioni l'opzione preferita; per cancellare: Privacy e sicurezza → Cancella dati di
            navigazione.
          </li>
          <li>
            <b>Firefox:</b> Opzioni/Preferenze → Privacy e sicurezza → Cookie e dati dei siti;
            gestisca blocchi e cancellazioni.
          </li>
          <li>
            <b>Safari (macOS/iOS):</b> Preferenze/Impostazioni → Privacy → Gestisci dati siti
            web; per blocco cookie segua le opzioni disponibili.
          </li>
          <li>
            <b>Edge:</b> Impostazioni → Cookie e autorizzazioni sito → Gestione e cancellazione
            cookie e dati dei siti.
          </li>
        </ul>
      </section>

      <section className="legal-section">
        <h2>{TERZE_PARTI ? '12' : '11'}. Conservazione</h2>
        <ul>
          <li>
            Le informazioni tecniche indicate al capitolo 8 sono conservate per la durata riportata
            nella tabella e restano esclusivamente nel dispositivo dell'utente.
          </li>
          <li>
            La scelta sul consenso è conservata per 6 mesi, trascorsi i quali viene richiesta di
            nuovo.
          </li>
          {TERZE_PARTI && (
            <li>
              I cookie degli strumenti di terze parti hanno le durate indicate nella tabella e
              stabilite dai rispettivi fornitori.
            </li>
          )}
        </ul>
      </section>

      <section className="legal-section">
        <h2>{TERZE_PARTI ? '13' : '12'}. Trasferimenti di dati</h2>
        {TERZE_PARTI ? (
          <p>
            Il Titolare non effettua direttamente trasferimenti di dati extra-UE tramite gli
            strumenti tecnici del Sito. Per gli strumenti di terze parti, vedi il capitolo 10.
          </p>
        ) : (
          <p>
            Gli strumenti utilizzati dal Sito restano nel dispositivo dell'utente e non comportano
            alcun trasferimento di dati verso terzi o fuori dallo Spazio Economico Europeo.
          </p>
        )}
        <p>
          Per i trasferimenti collegati ai dati che l'utente invia volontariamente tramite i moduli
          del Sito si rinvia alla <Link to="/privacy-policy" className="legal-inline-link">Privacy Policy</Link>.
        </p>
      </section>

      <section className="legal-section">
        <h2>{TERZE_PARTI ? '14' : '13'}. I Suoi diritti</h2>
        <p>
          In relazione ai dati personali eventualmente trattati, Lei può esercitare i diritti
          previsti dagli artt. 15-22 del GDPR (accesso, rettifica, cancellazione, limitazione,
          portabilità, opposizione) e revocare in qualsiasi momento il consenso prestato, senza
          pregiudicare la liceità del trattamento effettuato prima della revoca. Ha inoltre il
          diritto di proporre reclamo all'Autorità Garante per la protezione dei dati personali
          (www.garanteprivacy.it).
        </p>
      </section>

      <section className="legal-section">
        <h2>{TERZE_PARTI ? '15' : '14'}. Aggiornamenti di questa Cookie Policy</h2>
        <p>
          La presente Cookie Policy può essere aggiornata per riflettere cambiamenti normativi o
          tecnici o dei servizi utilizzati dal Sito (ad esempio l'aggiunta o la rimozione di
          strumenti). La versione aggiornata è pubblicata su questa pagina con la data di ultimo
          aggiornamento. Se vengono attivati nuovi strumenti che richiedono il consenso, il banner
          viene mostrato di nuovo.
        </p>
      </section>

      <section className="legal-section">
        <h2>{TERZE_PARTI ? '16' : '15'}. Contatti</h2>
        <p>
          Per domande sulla presente Cookie Policy o per esercitare i Suoi diritti, può contattarci:
        </p>
        <ul>
          <li><b>Email:</b> visionary.iasolution@gmail.com</li>
          <li><b>Telefono:</b> 3489015733 / 3793104418</li>
        </ul>
      </section>
    </LegalLayout>
  )
}
