"use client";

/* eslint-disable @next/next/no-img-element -- Official brand assets are served unchanged. */
import Link from "next/link";
import { useMemo, useState } from "react";

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${publicBasePath}${path}`;

type SectionKey =
  | "mission"
  | "programs"
  | "emergencies"
  | "evidence"
  | "advocacy"
  | "fundraising"
  | "communities"
  | "risk"
  | "digital";

type SignalKind = "opportunity" | "action" | "risk" | "alert";

type Signal = {
  id: string;
  kind: SignalKind;
  label: string;
  title: string;
  detail: string;
  meta: string;
  action: string;
  owner: string;
  section: SectionKey;
  sources: string[];
  why: string[];
};

const sections: Array<{
  id: SectionKey;
  label: string;
  subtitle: string;
  icon: string;
}> = [
  { id: "mission", label: "Mission Control", subtitle: "Executive view", icon: "◎" },
  { id: "programs", label: "Progetti & grant", subtitle: "Portfolio", icon: "▦" },
  { id: "emergencies", label: "Emergenze", subtitle: "Readiness & response", icon: "△" },
  { id: "evidence", label: "Impatto & evidenze", subtitle: "Outcome", icon: "✦" },
  { id: "advocacy", label: "Advocacy & campagne", subtitle: "Policy change", icon: "↗" },
  { id: "fundraising", label: "Fundraising", subtitle: "Sostenitori", icon: "◉" },
  { id: "communities", label: "Comunità & reti", subtitle: "Partecipazione", icon: "⬡" },
  { id: "risk", label: "Risk & safeguarding", subtitle: "Accountability", icon: "◇" },
  { id: "digital", label: "Digital & knowledge", subtitle: "AI adoption", icon: "⌘" },
];

const sectionCopy: Record<
  SectionKey,
  {
    eyebrow: string;
    title: string;
    description: string;
    insight: string;
    insightBody: string;
    source: string;
  }
> = {
  mission: {
    eyebrow: "MISSIONE LIVE",
    title: "Mission Control",
    description: "Opportunità, azioni, rischi e alert lungo tutta la catena della missione.",
    insight: "Quattro segnali chiedono una decisione o un’azione oggi.",
    insightBody:
      "Un’evidenza è pronta per l’advocacy; una campagna ha un pubblico ad alta affinità; un gate di progetto richiede mitigazione e un dossier è ancora incompleto.",
    source: "Grant App · CRM · Analytics · Project reporting · Risk",
  },
  programs: {
    eyebrow: "PORTFOLIO & GRANT INTELLIGENCE",
    title: "Progetti & grant",
    description: "Scadenze, capacità, partner e dipendenze ordinati per impatto sulla missione.",
    insight: "Tre progetti richiedono presidio prima della prossima scadenza.",
    insightBody:
      "Jarvis ha correlato attività, carico interno e dipendenze esterne. Un progetto può essere recuperato riallocando una capacità già disponibile.",
    source: "Grant Management App · Finance · Partner data",
  },
  emergencies: {
    eyebrow: "HUMANITARIAN RESPONSE INTELLIGENCE",
    title: "Emergenze",
    description: "Severità, accesso, capacità dei partner e gap di risposta trasformati in priorità 24/72 ore.",
    insight: "Una capacità partner può coprire un gap di risposta se attivata questa settimana.",
    insightBody:
      "Il partner ha accesso territoriale e capacità compatibile. Prima dell’attivazione servono verifica safeguarding, copertura del gap e approvazione del responsabile.",
    source: "Situation updates · Partner capacity · Funding · Safeguarding",
  },
  evidence: {
    eyebrow: "EVIDENCE INTELLIGENCE",
    title: "Impatto & evidenze",
    description: "Outcome, dati e testimonianze trasformati in prove utilizzabili e tracciabili.",
    insight: "Due risultati sono pronti per diventare evidenza di cambiamento.",
    insightBody:
      "Le fonti quantitative e qualitative sono coerenti. Manca soltanto la validazione finale del responsabile prima dell’uso nel policy brief.",
    source: "MEL framework · Project reports · Content",
  },
  advocacy: {
    eyebrow: "POLICY & CAMPAIGN INTELLIGENCE",
    title: "Advocacy & campagne",
    description: "Evidenze, finestre istituzionali e mobilitazione collegate alla prossima leva di cambiamento.",
    insight: "Una finestra istituzionale rende prioritario il dossier trasparenza.",
    insightBody:
      "La posizione è già sostenuta da dati pubblici, monitoraggio civico e contenuti. Il brief può essere preparato oggi per la revisione umana.",
    source: "Policy calendar · Publications · Media monitoring",
  },
  fundraising: {
    eyebrow: "SUPPORTER INTELLIGENCE",
    title: "Fundraising",
    description: "Segnali di relazione, contenuti e impatto per attivare la prossima azione migliore.",
    insight: "Una storia di cambiamento può riattivare un segmento di sostenitori.",
    insightBody:
      "Il segmento ha affinità tematica, una relazione storica e un calo recente di engagement. Jarvis ha preparato il percorso, non l’invio.",
    source: "CRM · Campaigns · Content · Donation history",
  },
  communities: {
    eyebrow: "COMMUNITY & NETWORK INTELLIGENCE",
    title: "Comunità & reti",
    description: "Territori, persone titolari di diritti e alleanze resi visibili nelle decisioni.",
    insight: "Una voce territoriale manca ancora dal prossimo tavolo di co-progettazione.",
    insightBody:
      "La mappa di partecipazione mostra copertura istituzionale e tecnica, ma non ancora la rappresentanza diretta di una comunità coinvolta.",
    source: "Stakeholder map · Territory notes · Partnerships",
  },
  risk: {
    eyebrow: "RISK, SAFEGUARDING & COMPLIANCE",
    title: "Risk & safeguarding",
    description: "Segnali sensibili, controlli e responsabilità con accessi ed escalation dedicati.",
    insight: "Due controlli richiedono chiusura prima del prossimo gate operativo.",
    insightBody:
      "Le azioni correttive sono già assegnate. Jarvis segnala scadenza, dipendenze e documenti mancanti senza esporre dati sensibili.",
    source: "Risk register · Safeguarding · Internal controls",
  },
  digital: {
    eyebrow: "AI ADOPTION & KNOWLEDGE",
    title: "Digital & knowledge",
    description: "Adozione, competenze e conoscenza organizzativa per un uso responsabile dell’AI.",
    insight: "Il passaggio dal pilot allo staff può partire da tre workflow misurabili.",
    insightBody:
      "Briefing, ricerca interna e preparazione dossier mostrano valore, rischio contenuto e una chiara possibilità di misurare tempo e qualità.",
    source: "Microsoft 365 · Knowledge base · AI pilot",
  },
};

const signals: Signal[] = [
  {
    id: "response-partner",
    kind: "opportunity",
    label: "OPPORTUNITÀ",
    title: "Una partnership può coprire un gap di risposta questa settimana",
    detail: "Accesso territoriale · capacità disponibile · verifica safeguarding aperta",
    meta: "Finestra operativa: 72 ore",
    action: "Prepara il response brief",
    owner: "Humanitarian Response",
    section: "emergencies",
    sources: ["Situation updates", "Partner capacity", "Safeguarding"],
    why: [
      "Il partner opera già nell’area interessata.",
      "La capacità disponibile è coerente con il gap prioritario.",
      "Restano verifica safeguarding e approvazione prima dell’attivazione.",
    ],
  },
  {
    id: "evidence-policy",
    kind: "opportunity",
    label: "OPPORTUNITÀ",
    title: "Un’evidenza è pronta per diventare proposta politica",
    detail: "Dati, testimonianze e posizione istituzionale sono allineati",
    meta: "Finestra utile: 12 giorni · confidenza 89%",
    action: "Prepara l’advocacy brief",
    owner: "Advocacy & Policy",
    section: "advocacy",
    sources: ["Project reporting", "Pubblicazioni", "Policy calendar"],
    why: [
      "L’outcome ha due fonti indipendenti e una validazione metodologica.",
      "La finestra istituzionale è aperta per dodici giorni.",
      "La posizione è coerente con la strategia Agorà 2028.",
    ],
  },
  {
    id: "supporter-path",
    kind: "action",
    label: "NEXT BEST ACTION",
    title: "Una campagna può attivare un pubblico già sensibile",
    detail: "Affinità tematica alta · relazione storica · contenuto già disponibile",
    meta: "Percorso proposto in 3 passaggi",
    action: "Costruisci il percorso",
    owner: "Fundraising",
    section: "fundraising",
    sources: ["CRM sostenitori", "Campaign analytics", "Content"],
    why: [
      "Il segmento ha già sostenuto iniziative nella stessa area.",
      "L’engagement recente è sceso, ma la relazione resta attiva.",
      "Una storia di cambiamento è pronta per revisione e approvazione.",
    ],
  },
  {
    id: "project-gate",
    kind: "risk",
    label: "RISCHIO",
    title: "Un passaggio di progetto richiede presidio prima del prossimo gate",
    detail: "Dipendenza esterna · copertura parziale · scadenza ravvicinata",
    meta: "Impatto alto · 18 giorni al gate",
    action: "Apri il piano di mitigazione",
    owner: "Programmi",
    section: "programs",
    sources: ["Grant Management App", "Finance", "Partner notes"],
    why: [
      "Una dipendenza esterna non ha ancora una data confermata.",
      "La capacità interna copre solo il 72% dell’attività residua.",
      "Una riallocazione già disponibile riduce l’esposizione.",
    ],
  },
  {
    id: "reporting-pack",
    kind: "alert",
    label: "ALERT",
    title: "Un dossier di rendicontazione non è ancora completo",
    detail: "Due evidenze mancanti · una validazione ancora aperta",
    meta: "Scadenza tra 9 giorni",
    action: "Assegna le attività",
    owner: "Impact & Accountability",
    section: "evidence",
    sources: ["Project reporting", "Evidence repository", "Grant App"],
    why: [
      "Il dossier contiene 12 evidenze su 14 richieste.",
      "I due elementi mancanti hanno già un responsabile potenziale.",
      "La validazione finale può essere completata prima della scadenza.",
    ],
  },
  {
    id: "territory-voice",
    kind: "alert",
    label: "ALERT",
    title: "Una voce territoriale manca dal prossimo tavolo",
    detail: "Copertura tecnica completa · rappresentanza diretta incompleta",
    meta: "Tavolo tra 14 giorni",
    action: "Completa la mappa",
    owner: "Community Engagement",
    section: "communities",
    sources: ["Stakeholder map", "Territory notes"],
    why: [
      "Sono presenti enti, partner e competenze tecniche.",
      "Manca una rappresentanza diretta della comunità coinvolta.",
      "Tre contatti compatibili sono già nella rete territoriale.",
    ],
  },
  {
    id: "risk-actions",
    kind: "risk",
    label: "RISCHIO",
    title: "Due azioni correttive devono chiudersi prima del gate",
    detail: "Owner assegnati · documentazione parziale · escalation definita",
    meta: "Prima scadenza: 6 giorni",
    action: "Verifica lo stato",
    owner: "Risk & Compliance",
    section: "risk",
    sources: ["Risk register", "Control reports"],
    why: [
      "Entrambe le azioni sono prerequisite del gate operativo.",
      "I responsabili sono assegnati, ma manca la prova di chiusura.",
      "L’escalation prevista può essere attivata fra tre giorni.",
    ],
  },
  {
    id: "ai-workflows",
    kind: "opportunity",
    label: "OPPORTUNITÀ",
    title: "Tre workflow possono accelerare l’adozione responsabile dell’AI",
    detail: "Valore misurabile · rischio contenuto · fonti autorizzate",
    meta: "Pilot operativo: 8 settimane",
    action: "Apri il pilot brief",
    owner: "Digital Transformation",
    section: "digital",
    sources: ["AI pilot", "Knowledge base", "Security policy"],
    why: [
      "I workflow non richiedono decisioni automatiche.",
      "Tempo e qualità possono essere misurati prima e dopo.",
      "Il percorso è coerente con formazione e responsabilità previste.",
    ],
  },
];

const publicMetrics = [
  { value: "€52,5M", label: "Proventi 2025", change: "+9,4% vs 2024", source: "Bilancio p. 102" },
  { value: "198", label: "Progetti complessivi", change: "55 Italia/Europa · 143 mondo", source: "Bilancio p. 4" },
  { value: "120.600", label: "Donatori regolari", change: "46% da oltre 10 anni", source: "Bilancio p. 110" },
  { value: "5", label: "Campagne nazionali", change: "2025", source: "Bilancio p. 4" },
];

const missionFlow = [
  { label: "Risorse & fiducia", value: "€52,5M", status: "stable", note: "dato pubblico 2025" },
  { label: "Programmi", value: "198", status: "attention", note: "3 segnali demo" },
  { label: "Evidenze", value: "14", status: "attention", note: "2 da completare · demo" },
  { label: "Advocacy", value: "5", status: "stable", note: "campagne 2025" },
  { label: "Cambiamento", value: "3", status: "stable", note: "leve attive · demo" },
  { label: "Accountability", value: "92%", status: "stable", note: "copertura demo" },
];

const initiatives = [
  { name: "MUPA", area: "Violenza di genere", reach: "8M persone", signal: "Evidence → advocacy", status: "Opportunità" },
  { name: "#RenditiConto", area: "Migrazione & trasparenza", reach: "Monitoraggio civico", signal: "Finestra istituzionale", status: "Priorità" },
  { name: "AI4Deliberation", area: "Partecipazione & AI", reach: "2024–2027", signal: "Pilot & knowledge", status: "On track" },
  { name: "Terre Mutate", area: "Resilienza territoriale", reach: "14 tappe 2026", signal: "Rete territoriale", status: "Attivo" },
];

const roles = [
  "Direzione Generale",
  "Programmi",
  "Fundraising",
  "Advocacy",
  "Accountability",
  "Digital Transformation",
  "Consiglio Direttivo",
];

const prompts: Record<SectionKey, string[]> = {
  mission: ["Prepara il Morning Brief", "Cosa richiede una decisione?", "Crea il brief per il board"],
  programs: ["Mostra i gate a rischio", "Spiega il progetto esposto", "Prepara la mitigazione"],
  emergencies: ["Qual è il gap prioritario?", "Prepara il piano 72 ore", "Verifica capacità e guardrail"],
  evidence: ["Quali evidenze mancano?", "Prepara la checklist", "Crea l’evidence brief"],
  advocacy: ["Qual è la finestra utile?", "Prepara il policy brief", "Confronta le fonti"],
  fundraising: ["Qual è la next best action?", "Prepara il percorso", "Quali relazioni presidiare?"],
  communities: ["Chi manca dal tavolo?", "Completa la stakeholder map", "Mostra la copertura territoriale"],
  risk: ["Quali azioni sono aperte?", "Mostra le dipendenze", "Prepara l’escalation brief"],
  digital: ["Quali workflow partirebbero?", "Prepara il pilot", "Mostra guardrail e metriche"],
};

const kindOrder: Record<SignalKind, number> = {
  opportunity: 0,
  action: 1,
  risk: 2,
  alert: 3,
};

const executiveSignalIds = [
  "evidence-policy",
  "supporter-path",
  "project-gate",
  "reporting-pack",
];

const executiveSignals = executiveSignalIds
  .map((id) => signals.find((signal) => signal.id === id))
  .filter((signal): signal is Signal => Boolean(signal));

export default function DemoWorkspace() {
  const [activeSection, setActiveSection] = useState<SectionKey>("mission");
  const [activeSignal, setActiveSignal] = useState<Signal | null>(executiveSignals[0]);
  const [role, setRole] = useState("Direzione Generale");
  const [period, setPeriod] = useState("Oggi");
  const [detailOpen, setDetailOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [workflowOpen, setWorkflowOpen] = useState(false);
  const [workflowStarted, setWorkflowStarted] = useState(false);
  const [completed, setCompleted] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [jarvisResponse, setJarvisResponse] = useState(
    "Ho collegato i segnali autorizzati. Quattro elementi meritano attenzione oggi: un’opportunità, una next best action, un rischio e un alert.",
  );

  const copy = sectionCopy[activeSection];

  const visibleSignals = useMemo(() => {
    if (activeSection === "mission") {
      return [...executiveSignals].sort((a, b) => kindOrder[a.kind] - kindOrder[b.kind]);
    }
    const exact = signals.filter((signal) => signal.section === activeSection);
    const supporting = signals.filter((signal) => signal.section !== activeSection);
    return [...exact, ...supporting].slice(0, 4);
  }, [activeSection]);

  function navigate(section: SectionKey) {
    setActiveSection(section);
    const sectionSignal = signals.find((signal) => signal.section === section) ?? executiveSignals[0];
    setActiveSignal(sectionSignal);
    setDetailOpen(false);
    setJarvisResponse(`${sectionCopy[section].insightBody} Vuoi che prepari l’azione consigliata?`);
  }

  function openSignal(signal: Signal) {
    setActiveSignal(signal);
    setDetailOpen(true);
  }

  function askJarvis(prompt: string) {
    const normalized = prompt.toLowerCase();
    if (normalized.includes("board")) {
      setBriefOpen(true);
      return;
    }

    const responses: Record<SectionKey, string> = {
      mission:
        "Priorità 1: validare il policy brief. Priorità 2: aprire la mitigazione del gate di progetto. Priorità 3: completare il dossier. La next best action fundraising può partire dopo l’approvazione contenuti.",
      programs:
        "Il gate è esposto per una dipendenza esterna e capacità interna parziale. Propongo una riallocazione temporanea, una verifica partner entro 48 ore e una decisione al checkpoint di venerdì.",
      emergencies:
        "Il gap prioritario può essere coperto da un partner già presente sul territorio. Ho preparato un piano 24/72 ore con capacità, funding, safeguarding e punti di approvazione.",
      evidence:
        "Il dossier contiene 12 evidenze su 14. Ho preparato owner, checklist e scadenze per i due elementi mancanti. La validazione finale resta al responsabile Impact & Accountability.",
      advocacy:
        "La finestra istituzionale è utile per dodici giorni. Il brief può integrare monitoraggio civico, outcome di progetto e posizione pubblica. Ho evidenziato i passaggi che richiedono revisione politica e legale.",
      fundraising:
        "Propongo un percorso in tre passaggi: storia di cambiamento, evidenza verificata, richiesta coerente. Nessun invio automatico: segmento, claim e timing devono essere approvati dal team.",
      communities:
        "La stakeholder map copre partner tecnici e istituzionali. Manca una rappresentanza diretta della comunità. Ho trovato tre contatti nella rete territoriale e preparato il confronto.",
      risk:
        "Due azioni correttive precedono il prossimo gate. Gli owner sono assegnati; mancano le prove di chiusura. Posso preparare un brief separato, rispettando gli accessi riservati.",
      digital:
        "I tre workflow iniziali sono: briefing con fonti, ricerca interna e preparazione dossier. Il pilot misura tempo, qualità, errori e aderenza ai guardrail per otto settimane.",
    };
    setJarvisResponse(responses[activeSection]);
  }

  function submitJarvis(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const prompt = input.trim();
    if (!prompt) return;
    askJarvis(prompt);
    setInput("");
  }

  function toggleComplete(id: string) {
    setCompleted((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <main className="demo-shell">
      <aside className="demo-sidebar">
        <Link className="demo-brand" href="/" aria-label="Torna alla presentazione">
          <img className="demo-streetbeat" src={asset("/streetbeat-logo-compact-dark-bg.svg")} alt="Streetbeat" />
        </Link>

        <div className="demo-org">
          <span className="demo-org-mark">a</span>
          <div><b>ActionAid</b><small>Mission Intelligence</small></div>
        </div>

        <nav className="demo-nav" aria-label="Aree del workspace">
          <span className="demo-nav-label">WORKSPACE</span>
          {sections.map((section) => (
            <button
              className={activeSection === section.id ? "active" : ""}
              onClick={() => navigate(section.id)}
              type="button"
              key={section.id}
            >
              <i>{section.icon}</i>
              <span><b>{section.label}</b><small>{section.subtitle}</small></span>
              {section.id === "mission" && <em>LIVE</em>}
              {section.id === "risk" && <em className="count">2</em>}
            </button>
          ))}
        </nav>

        <div className="demo-sidebar-bottom">
          <div className="connected-sources">
            <span><i /> 18 fonti collegate</span>
            <small>Ultima sincronizzazione 4 min fa</small>
          </div>
          <div className="demo-profile">
            <span>DG</span>
            <div><b>Direzione Generale</b><small>Vista executive</small></div>
            <i>•••</i>
          </div>
        </div>
      </aside>

      <section className="demo-main">
        <header className="demo-header">
          <div className="demo-title">
            <span>{copy.eyebrow}</span>
            <h1>{copy.title}</h1>
            <p>{copy.description}</p>
          </div>
          <div className="demo-controls">
            <div className="demo-status"><i /> Operativo</div>
            <label>
              <span>Vista</span>
              <select value={role} onChange={(event) => setRole(event.target.value)}>
                {roles.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              <span>Periodo</span>
              <select value={period} onChange={(event) => setPeriod(event.target.value)}>
                <option>Oggi</option>
                <option>7 giorni</option>
                <option>30 giorni</option>
                <option>YTD</option>
              </select>
            </label>
          </div>
        </header>

        <div className="demo-banner">
          <span>SCENARIO DEMO</span>
          <p>Numeri organizzativi dal Bilancio Sociale 2025. Alert, forecast e raccomandazioni sono esempi dimostrativi basati su dati pubblici.</p>
          <button type="button" onClick={() => setDetailOpen(true)}>Come leggere la demo ↗</button>
        </div>

        <div className="demo-scroll">
          <section className="ai-priority">
            <div className="priority-copy">
              <span><i>✦</i> AI INSIGHT · PRIORITÀ DI {period.toUpperCase()}</span>
              <h2>{copy.insight}</h2>
              <p>{copy.insightBody}</p>
              <div className="priority-actions">
                <button type="button" onClick={() => setBriefOpen(true)}>Apri il brief <b>→</b></button>
                <button type="button" onClick={() => setDetailOpen(true)}>Perché lo segnala?</button>
              </div>
              <small>Fonti: {copy.source} · Ultima sincronizzazione 4 min fa</small>
            </div>
            <div className="priority-summary">
              <span>DECISIONI DI OGGI</span>
              <div><i className="signal-dot opportunity" /><b>1</b><small>opportunità</small></div>
              <div><i className="signal-dot action" /><b>1</b><small>next action</small></div>
              <div><i className="signal-dot risk" /><b>1</b><small>rischio</small></div>
              <div><i className="signal-dot alert" /><b>1</b><small>alert</small></div>
            </div>
          </section>

          <section className="signal-section">
            <div className="panel-heading">
              <div><span>PRIORITÀ ORDINATE PER IMPATTO</span><h2>Cosa merita attenzione adesso</h2></div>
              <button type="button">Filtri <b>2</b></button>
            </div>
            <div className="signal-grid">
              {visibleSignals.map((signal) => (
                <article
                  className={`signal-card ${signal.kind} ${completed.includes(signal.id) ? "completed" : ""}`}
                  key={signal.id}
                >
                  <div className="signal-card-top">
                    <span><i />{signal.label}</span>
                    <small>{signal.meta}</small>
                  </div>
                  <h3>{signal.title}</h3>
                  <p>{signal.detail}</p>
                  <div className="signal-meta">
                    <span>Owner</span><b>{signal.owner}</b>
                  </div>
                  <div className="signal-card-actions">
                    <button type="button" onClick={() => openSignal(signal)}>{signal.action} <b>→</b></button>
                    <button
                      className="complete-button"
                      aria-label={completed.includes(signal.id) ? "Riapri segnale" : "Segna come preso in carico"}
                      type="button"
                      onClick={() => toggleComplete(signal.id)}
                    >
                      {completed.includes(signal.id) ? "✓" : "○"}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mission-panel">
            <div className="panel-heading">
              <div><span>MISSION CHAIN LIVE</span><h2>Dove la missione accelera o richiede presidio</h2></div>
              <button type="button" onClick={() => navigate("mission")}>Vista completa ↗</button>
            </div>
            <div className="flow-row">
              {missionFlow.map((step, index) => (
                <div className={`flow-step ${step.status}`} key={step.label}>
                  <span>0{index + 1}</span>
                  <b>{step.value}</b>
                  <p>{step.label}</p>
                  <small>{step.note}</small>
                  {index < missionFlow.length - 1 && <i>→</i>}
                </div>
              ))}
            </div>
          </section>

          <section className="two-column-panels">
            <div className="initiative-panel">
              <div className="panel-heading compact">
                <div><span>INIZIATIVE & SEGNALI</span><h2>Dati pubblici, letti per la prossima azione</h2></div>
                <small>Aggiornato oggi</small>
              </div>
              <div className="initiative-table">
                <div className="initiative-head"><span>INIZIATIVA</span><span>AREA</span><span>SEGNALE</span><span>STATO</span></div>
                {initiatives.map((initiative) => (
                  <button type="button" onClick={() => setJarvisResponse(`${initiative.name}: ${initiative.signal}. Posso correlare fonti, owner e prossima azione in uno scenario operativo.`)} key={initiative.name}>
                    <span><b>{initiative.name}</b><small>{initiative.reach}</small></span>
                    <span>{initiative.area}</span>
                    <span>{initiative.signal}</span>
                    <span className={initiative.status === "Priorità" ? "initiative-priority" : ""}>{initiative.status}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="action-panel">
              <div className="panel-heading compact">
                <div><span>NEXT BEST ACTIONS</span><h2>Pronte per revisione</h2></div>
                <small>{completed.length}/4 prese in carico</small>
              </div>
              <div className="action-list">
                {visibleSignals.slice(0, 3).map((signal, index) => (
                  <button type="button" onClick={() => openSignal(signal)} key={signal.id}>
                    <span>0{index + 1}</span>
                    <div><b>{signal.action}</b><small>{signal.owner} · {signal.meta}</small></div>
                    <i>→</i>
                  </button>
                ))}
              </div>
              <button className="workflow-button" type="button" onClick={() => setWorkflowOpen(true)}>
                Avvia un workflow con approvazione <span>↗</span>
              </button>
            </div>
          </section>

          <section className="metric-section">
            <div className="panel-heading compact">
              <div><span>CONTESTO ORGANIZZATIVO</span><h2>I numeri sostengono la decisione</h2></div>
              <small>Fonte: Bilancio Sociale 2025</small>
            </div>
            <div className="metric-grid">
              {publicMetrics.map((metric) => (
                <article key={metric.label}>
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                  <p>{metric.change}</p>
                  <small>{metric.source}</small>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <aside className="jarvis-panel">
        <header>
          <div className="jarvis-live-orb" aria-hidden="true">
            <span /><span /><span /><span /><span />
            <b>✦</b>
          </div>
          <div><h2>Jarvis</h2><span><i /> Mission Copilot</span></div>
          <button type="button" aria-label="Altre opzioni">•••</button>
        </header>

        <div className="jarvis-context">
          <span>CONTESTO ATTIVO</span>
          <b>{copy.title}</b>
          <small>{role} · {period}</small>
        </div>

        <div className="jarvis-conversation">
          <div className="jarvis-message">
            <span>J</span>
            <div>
              <b>Buongiorno</b>
              <p>{jarvisResponse}</p>
              <small>Risposta basata sulle fonti autorizzate</small>
            </div>
          </div>

          <div className="jarvis-source-list">
            <span>FONTI USATE</span>
            <div>{copy.source.split(" · ").map((source) => <small key={source}>✓ {source}</small>)}</div>
          </div>
        </div>

        <div className="jarvis-bottom">
          <div className="prompt-list">
            <span>SUGGERIMENTI</span>
            {prompts[activeSection].map((prompt) => (
              <button type="button" onClick={() => askJarvis(prompt)} key={prompt}>{prompt}</button>
            ))}
          </div>
          <form onSubmit={submitJarvis}>
            <button type="button" aria-label="Allega un file">＋</button>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Chiedi a Jarvis…"
              aria-label="Messaggio per Jarvis"
            />
            <button type="submit" aria-label="Invia">↑</button>
          </form>
          <small>Jarvis può commettere errori. Verifica dati e decisioni critiche.</small>
        </div>
      </aside>

      {detailOpen && (
        <div className="demo-modal-backdrop" role="presentation" onMouseDown={() => setDetailOpen(false)}>
          <section className="demo-modal" role="dialog" aria-modal="true" aria-label="Dettaglio segnale" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" onClick={() => setDetailOpen(false)}>×</button>
            {activeSignal ? (
              <>
                <span className={`modal-kind ${activeSignal.kind}`}><i />{activeSignal.label} · SCENARIO DEMO</span>
                <h2>{activeSignal.title}</h2>
                <p>{activeSignal.detail}</p>
                <div className="why-list">
                  <span>PERCHÉ LO SEGNALA</span>
                  {activeSignal.why.map((item, index) => (
                    <div key={item}><b>0{index + 1}</b><p>{item}</p></div>
                  ))}
                </div>
                <div className="modal-sources">
                  <span>FONTI</span>
                  <div>{activeSignal.sources.map((source) => <small key={source}>✓ {source}</small>)}</div>
                </div>
                <div className="modal-owner">
                  <div><span>OWNER</span><b>{activeSignal.owner}</b></div>
                  <div><span>URGENZA</span><b>{activeSignal.meta}</b></div>
                </div>
                <button className="modal-primary" type="button" onClick={() => { setWorkflowOpen(true); setDetailOpen(false); }}>
                  {activeSignal.action} <span>→</span>
                </button>
              </>
            ) : (
              <>
                <span className="modal-kind action"><i />COME LEGGERE LA DEMO</span>
                <h2>Dati reali. Decisioni di scenario.</h2>
                <p>I numeri del Bilancio Sociale 2025 sono indicati con la fonte. Priorità, alert, forecast e azioni sono esempi dimostrativi e non descrivono situazioni operative reali di ActionAid.</p>
              </>
            )}
          </section>
        </div>
      )}

      {briefOpen && (
        <div className="demo-modal-backdrop" role="presentation" onMouseDown={() => setBriefOpen(false)}>
          <section className="demo-modal brief-modal" role="dialog" aria-modal="true" aria-label="Morning Brief" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" onClick={() => setBriefOpen(false)}>×</button>
            <span className="modal-kind action"><i />MORNING BRIEF · {period.toUpperCase()}</span>
            <h2>Quattro cose da sapere.<br />Tre decisioni da prendere.</h2>
            <div className="brief-list">
              {executiveSignals.map((signal, index) => (
                <div key={signal.id}>
                  <span>0{index + 1}</span>
                  <i className={`signal-dot ${signal.kind}`} />
                  <p><b>{signal.title}</b><small>{signal.owner} · {signal.meta}</small></p>
                  <button type="button" onClick={() => { setActiveSignal(signal); setBriefOpen(false); setDetailOpen(true); }}>Apri →</button>
                </div>
              ))}
            </div>
            <div className="brief-footer"><span>Preparato da Jarvis</span><small>Fonti e raccomandazioni da verificare prima di ogni decisione.</small></div>
          </section>
        </div>
      )}

      {workflowOpen && (
        <div className="demo-modal-backdrop" role="presentation" onMouseDown={() => setWorkflowOpen(false)}>
          <section className="demo-modal workflow-modal" role="dialog" aria-modal="true" aria-label="Avvio workflow" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" onClick={() => setWorkflowOpen(false)}>×</button>
            <span className="modal-kind action"><i />WORKFLOW CON APPROVAZIONE</span>
            <h2>{workflowStarted ? "Workflow avviato." : activeSignal?.action ?? "Prepara l’azione"}</h2>
            {workflowStarted ? (
              <div className="workflow-success">
                <span>✓</span>
                <p>Owner, fonti e scadenza sono stati aggiunti al piano. La prima azione attende revisione umana.</p>
                <button type="button" onClick={() => setWorkflowOpen(false)}>Torna alla dashboard</button>
              </div>
            ) : (
              <>
                <div className="workflow-steps">
                  <div><span>01</span><p><b>Raccogli fonti e contesto</b><small>Jarvis prepara il dossier</small></p><i>✓</i></div>
                  <div><span>02</span><p><b>Assegna owner e scadenza</b><small>{activeSignal?.owner ?? "Team responsabile"}</small></p><i>✓</i></div>
                  <div><span>03</span><p><b>Richiedi approvazione</b><small>Nessuna azione sensibile è automatica</small></p><i>○</i></div>
                </div>
                <button className="modal-primary" type="button" onClick={() => setWorkflowStarted(true)}>Avvia il workflow <span>→</span></button>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
