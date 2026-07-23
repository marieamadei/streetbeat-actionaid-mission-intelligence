/* eslint-disable @next/next/no-img-element -- Official brand assets are served unchanged. */
import Link from "next/link";

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${publicBasePath}${path}`;

const publicNumbers = [
  ["€52,5M", "proventi 2025"],
  ["198", "progetti in Italia, Europa e nel mondo"],
  ["120.600", "donatrici e donatori regolari"],
  ["5", "campagne nazionali"],
];

const intelligenceCards = [
  {
    number: "01",
    type: "OPPORTUNITÀ",
    title: "Un’evidenza è pronta per diventare proposta politica.",
    detail: "Dati, testimonianze e posizione istituzionale sono già allineati.",
    action: "Prepara l’advocacy brief",
    tone: "opportunity",
  },
  {
    number: "02",
    type: "NEXT BEST ACTION",
    title: "Una campagna può attivare un pubblico già sensibile.",
    detail: "Tema, contenuto e segmento di sostenitori mostrano una forte affinità.",
    action: "Costruisci il percorso",
    tone: "action",
  },
  {
    number: "03",
    type: "RISCHIO",
    title: "Un passaggio di progetto richiede presidio prima del prossimo gate.",
    detail: "Dipendenza esterna, copertura parziale e scadenza ravvicinata.",
    action: "Apri il piano di mitigazione",
    tone: "risk",
  },
  {
    number: "04",
    type: "ALERT",
    title: "Un dossier di rendicontazione non è ancora completo.",
    detail: "Mancano due evidenze e la validazione del responsabile.",
    action: "Assegna le attività",
    tone: "alert",
  },
];

const missionChain = [
  ["01", "Risorse & fiducia", "Donatori, grant, partnership"],
  ["02", "Programmi & territori", "Progetti, reti, comunità"],
  ["03", "Evidenze", "Outcome, dati, testimonianze"],
  ["04", "Advocacy & campagne", "Proposte, mobilitazione, pressione"],
  ["05", "Cambiamento", "Diritti, partecipazione, resilienza"],
  ["06", "Accountability", "Apprendere e generare nuova fiducia"],
];

const perspectives = [
  ["Programmi", "Portfolio, Grant & Response Intelligence", "Dove intervenire, con quali partner e quale capacità — anche nelle emergenze?"],
  ["Impatto", "Evidence Intelligence", "Quali risultati sono già dimostrabili e quali evidenze mancano?"],
  ["Advocacy", "Policy & Campaign Intelligence", "Quale segnale può diventare una proposta o una campagna?"],
  ["Fundraising", "Supporter Intelligence", "Quale relazione attivare, proteggere o far crescere?"],
  ["Reti", "Community & Partnership Intelligence", "Quali territori, voci e alleanze vanno coinvolti?"],
  ["Governance", "Risk & Accountability Intelligence", "Quale rischio richiede una decisione, un owner e una scadenza?"],
];

const systems = [
  "Microsoft 365",
  "Grant Management",
  "CRM sostenitori",
  "Finance",
  "Project reporting",
  "Analytics",
  "Knowledge base",
  "Risk & safeguarding",
];

export default function Home() {
  return (
    <main className="marketing-site">
      <nav className="site-nav" aria-label="Navigazione principale">
        <Link className="co-brand" href="/" aria-label="Streetbeat per ActionAid">
          <img className="streetbeat-logo" src={asset("/streetbeat-logo-compact-dark-bg.svg")} alt="Streetbeat" />
          <span className="brand-cross" aria-hidden="true">×</span>
          <span className="actionaid-lockup">
            <img src={asset("/actionaid-logo.svg")} alt="ActionAid" />
          </span>
        </Link>
        <div className="nav-links">
          <a href="#visione">Visione</a>
          <a href="#valore">Valore AI</a>
          <a href="#prodotto">Prodotto</a>
          <a href="#governance">Governance</a>
        </div>
        <Link className="button button-nav" href="/demo">
          Entra nella demo <span aria-hidden="true">↗</span>
        </Link>
      </nav>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><span /> STREETBEAT × ACTIONAID · CONCEPT DEMO</div>
          <h1>
            Trasformare ogni segnale in azione.
            <em> Senza arretrare.</em>
          </h1>
          <p>
            Mission Intelligence connette progetti, fundraising, advocacy,
            comunicazione e rischio per aiutare ActionAid a vedere prima, decidere
            meglio e agire con coerenza.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/demo">
              Vedi il prodotto in azione <span aria-hidden="true">→</span>
            </Link>
            <a className="button button-ghost" href="#visione">Scopri la visione</a>
          </div>
          <div className="hero-proof">
            <span><i className="dot green" /> OPPORTUNITÀ</span>
            <span><i className="dot blue" /> NEXT BEST ACTIONS</span>
            <span><i className="dot red" /> RISCHI</span>
            <span><i className="dot amber" /> ALERT</span>
          </div>
        </div>

        <div className="hero-stage" aria-label="Anteprima di ActionAid Mission Intelligence">
          <div className="photo-card">
            <img
              src={asset("/actionaid-citizenship.jpg")}
              alt="Una persona partecipa a una mobilitazione per il diritto alla cittadinanza"
            />
            <div className="photo-caption">
              <span>MISSIONE LIVE</span>
              <b>Persone e comunità protagoniste del cambiamento.</b>
            </div>
          </div>

          <div className="hero-product">
            <div className="product-topline">
              <div><span className="aa-mark">a</span><b>ActionAid Mission Intelligence</b></div>
              <small><i /> Aggiornato 4 min fa</small>
            </div>
            <div className="product-body">
              <div className="priority-preview">
                <span>PRIORITÀ DI OGGI · SCENARIO DEMO</span>
                <h3>Un’evidenza, una relazione e un rischio chiedono azione.</h3>
                <p>Jarvis ha collegato programmi, contenuti, sostenitori e scadenze. Ogni segnale ha una fonte, un responsabile e una prossima azione.</p>
                <div className="preview-row">
                  <article className="preview-opportunity">
                    <small>OPPORTUNITÀ</small>
                    <b>Evidence pack pronto</b>
                    <span>Prepara il policy brief →</span>
                  </article>
                  <article className="preview-risk">
                    <small>RISCHIO</small>
                    <b>Gate esposto</b>
                    <span>Apri mitigazione →</span>
                  </article>
                </div>
              </div>
              <div className="jarvis-preview">
                <div className="jarvis-orb" aria-hidden="true">
                  <span /><span /><span /><span />
                  <b>✦</b>
                </div>
                <div><b>Jarvis</b><small>Mission Copilot · operativo</small></div>
                <p>Vuoi che prepari il brief delle tre decisioni prioritarie?</p>
                <span>Apri il Morning Brief →</span>
              </div>
            </div>
          </div>

          <div className="floating-signal signal-one">
            <i className="dot green" />
            <span><small>OPPORTUNITÀ</small>Evidence pronta per advocacy</span>
          </div>
          <div className="floating-signal signal-two">
            <i className="dot amber" />
            <span><small>ALERT</small>Dossier incompleto · 9 giorni</span>
          </div>
        </div>
      </section>

      <section className="number-band" aria-label="Numeri pubblici ActionAid 2025">
        <div className="number-intro">
          <span>BILANCIO SOCIALE 2025</span>
          <p>Una missione ampia, con segnali che attraversano funzioni, territori e fonti diverse.</p>
        </div>
        {publicNumbers.map(([value, label]) => (
          <div className="public-number" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="section vision-section" id="visione">
        <div className="section-kicker">LA VISIONE</div>
        <div className="split-heading">
          <h2>L’AI è già entrata in ActionAid.<br /><em>Ora può lavorare per la missione nel suo insieme.</em></h2>
          <p>
            Nel 2025 ActionAid ha avviato licenze pilota di AI generativa e ha previsto
            l’estensione allo staff nel 2026. Streetbeat abilita il passo successivo:
            collega i segnali dell’organizzazione e li trasforma in priorità condivise,
            decisioni motivate e azioni tracciabili.
          </p>
        </div>

        <div className="maturity-bridge">
          <article className="maturity-now">
            <span className="bridge-label">IL PUNTO DI PARTENZA</span>
            <h3>AI per persone e singole attività.</h3>
            <ul>
              <li><i>✓</i> Produttività e collaborazione</li>
              <li><i>✓</i> Sperimentazioni nei progetti</li>
              <li><i>✓</i> Formazione e uso responsabile</li>
            </ul>
            <div className="source-note">Fonte: Bilancio Sociale 2025, pag. 39</div>
          </article>
          <div className="bridge-core">
            <span>STREETBEAT</span>
            <div className="bridge-pulse"><i /><i /><i /><b>✦</b></div>
            <p>Connette segnali, obiettivi, persone e decisioni.</p>
          </div>
          <article className="maturity-next">
            <span className="bridge-label">IL PASSO SUCCESSIVO</span>
            <h3>AI per la capacità di azione dell’organizzazione.</h3>
            <ul>
              <li><i>→</i> Fa emergere ciò che conta</li>
              <li><i>→</i> Spiega il perché e mostra le fonti</li>
              <li><i>→</i> Prepara owner, azione e scadenza</li>
            </ul>
            <div className="source-note">Controllo umano su ogni decisione</div>
          </article>
        </div>
      </section>

      <section className="dark-section" id="valore">
        <div className="section">
          <div className="section-kicker light">IL VANTAGGIO DELL’AI</div>
          <div className="split-heading value-heading">
            <h2>Non più dati da interpretare.<br /><em>Segnali che diventano azioni.</em></h2>
            <p>
              La dashboard parte da opportunità, next best actions, rischi e alert.
              I KPI restano disponibili, ma servono a spiegare e sostenere la decisione.
            </p>
          </div>
          <div className="intelligence-grid">
            {intelligenceCards.map((card) => (
              <article className={`intelligence-card ${card.tone}`} key={card.type}>
                <div className="card-top"><span>{card.number}</span><small><i />{card.type}</small></div>
                <h3>{card.title}</h3>
                <p>{card.detail}</p>
                <b>{card.action} <span>→</span></b>
              </article>
            ))}
          </div>
          <div className="scenario-disclaimer">
            <span>i</span>
            <p>Le raccomandazioni mostrate sono scenari dimostrativi costruiti su dati pubblici. In produzione, ogni insight è collegato alle fonti autorizzate e validato dalle persone responsabili.</p>
          </div>
        </div>
      </section>

      <section className="section product-section" id="prodotto">
        <div className="section-kicker">IL PRODOTTO</div>
        <div className="split-heading">
          <h2>I sistemi restano al loro posto.<br /><em>Le decisioni smettono di restare separate.</em></h2>
          <p>
            Streetbeat si integra con l’ecosistema esistente e crea una vista operativa
            trasversale: non sostituisce CRM, grant management o reporting, ma li rende
            capaci di parlare tra loro nel momento della decisione.
          </p>
        </div>

        <div className="systems-orbit">
          <div className="system-cloud">
            {systems.map((system, index) => (
              <span style={{ "--i": index } as React.CSSProperties} key={system}>{system}</span>
            ))}
          </div>
          <div className="streetbeat-core">
            <img src={asset("/streetbeat-logomark-compact-dark-bg.svg")} alt="" />
            <b>MISSION<br />INTELLIGENCE</b>
            <small>Sense · Decide · Act · Learn</small>
          </div>
          <div className="decision-output">
            <span>OUTPUT OPERATIVO</span>
            <div><i className="dot green" /><p><b>Opportunità</b> pronta da valutare</p><strong>ORA</strong></div>
            <div><i className="dot red" /><p><b>Rischio</b> con owner e mitigazione</p><strong>ALTO</strong></div>
            <div><i className="dot blue" /><p><b>Azione</b> preparata per il team</p><strong>OGGI</strong></div>
          </div>
        </div>

        <div className="mission-chain">
          <div className="chain-copy">
            <span>LA CATENA DELLA MISSIONE</span>
            <h3>Dalle risorse al cambiamento.<br />E dal cambiamento a nuova fiducia.</h3>
            <p>Una sola vista mostra dove la missione accelera, dove si interrompe e dove una decisione può cambiare il risultato.</p>
            <Link href="/demo">Esplora la Mission Chain <b>→</b></Link>
          </div>
          <div className="chain-steps">
            {missionChain.map(([number, title, body], index) => (
              <article className={index === 2 || index === 3 ? "active" : ""} key={number}>
                <span>{number}</span>
                <div><b>{title}</b><p>{body}</p></div>
                <i>{index === 2 || index === 3 ? "!" : "✓"}</i>
              </article>
            ))}
          </div>
        </div>

        <div className="perspectives-heading">
          <span>UNA MISSIONE, SEI PROSPETTIVE</span>
          <h3>A ogni funzione la domanda giusta.<br />A tutta l’organizzazione la stessa verità.</h3>
        </div>
        <div className="perspectives-grid">
          {perspectives.map(([tag, title, question], index) => (
            <article key={tag}>
              <span>0{index + 1}</span>
              <small>{tag}</small>
              <h4>{title}</h4>
              <p>{question}</p>
              <b>↗</b>
            </article>
          ))}
        </div>
      </section>

      <section className="role-section">
        <div className="section role-inner">
          <div className="role-copy">
            <div className="section-kicker light">INTELLIGENZA PER RUOLO</div>
            <h2>Lo stesso segnale.<br /><em>La decisione utile per ogni responsabilità.</em></h2>
            <p>
              Una scadenza di progetto ha implicazioni diverse per Programmi,
              Fundraising, Advocacy e Direzione. Streetbeat mostra a ciascun ruolo ciò
              che serve, con permessi, fonti e responsabilità coerenti.
            </p>
          </div>
          <div className="role-stack">
            <article><small>DIREZIONE</small><h3>Decisione & priorità</h3><p>Impatto sulla strategia, trade-off e owner.</p><span>01</span></article>
            <article><small>PROGRAMMI</small><h3>Piano operativo</h3><p>Dipendenze, evidenze e prossima azione.</p><span>02</span></article>
            <article><small>FUNDRAISING</small><h3>Promessa & relazione</h3><p>Opportunità, rischio e messaggio sostenibile.</p><span>03</span></article>
            <article><small>ADVOCACY</small><h3>Leva di cambiamento</h3><p>Segnale, posizione e finestra istituzionale.</p><span>04</span></article>
          </div>
        </div>
      </section>

      <section className="section governance-section" id="governance">
        <div className="section-kicker">AI RESPONSABILE</div>
        <div className="split-heading">
          <h2>L’AI prepara.<br /><em>Le persone decidono.</em></h2>
          <p>
            Streetbeat è progettato per mantenere giudizio professionale,
            responsabilità e valori al centro: esattamente l’impostazione dichiarata da
            ActionAid nel proprio percorso di adozione dell’AI.
          </p>
        </div>
        <div className="governance-grid">
          <article><span>01</span><h3>Fonti visibili</h3><p>Ogni insight mostra da quali dati e documenti deriva.</p></article>
          <article><span>02</span><h3>Permessi per ruolo</h3><p>Persone e team vedono solo ciò che è coerente con le responsabilità.</p></article>
          <article><span>03</span><h3>Human in command</h3><p>Azioni sensibili e decisioni restano soggette ad approvazione.</p></article>
          <article><span>04</span><h3>Audit trail</h3><p>Motivazioni, modifiche e approvazioni restano tracciabili.</p></article>
          <article><span>05</span><h3>Sicurezza by design</h3><p>Dati, retention e integrazioni sono configurati per policy.</p></article>
          <article><span>06</span><h3>Safeguarding</h3><p>I segnali sensibili seguono escalation e accessi dedicati.</p></article>
        </div>
      </section>

      <section className="final-cta">
        <img src={asset("/actionaid-mission.jpg")} alt="" aria-hidden="true" />
        <div className="final-overlay" />
        <div className="final-copy">
          <span>STREETBEAT × ACTIONAID</span>
          <h2>Vedere prima.<br />Decidere insieme.<br /><em>Agire dove conta.</em></h2>
          <p>Entra nella demo e prova una giornata operativa di ActionAid Mission Intelligence.</p>
          <Link className="button button-primary" href="/demo">Esplora la demo <span>→</span></Link>
        </div>
      </section>

      <footer>
        <Link className="footer-brand" href="/">
          <img src={asset("/streetbeat-logo-compact-dark-bg.svg")} alt="Streetbeat" />
        </Link>
        <p>Concept dimostrativo sviluppato da Streetbeat a partire da fonti pubbliche ActionAid. Dati di scenario esplicitamente indicati nella demo.</p>
        <div><a href="#top">Torna su ↑</a><Link href="/demo">Demo ↗</Link></div>
      </footer>
    </main>
  );
}
