// Tutti i contenuti del sito vivono qui.

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  tags: string[];
  problem: string;
  solution: string;
  ai: string;
  results: string[];
  /** Passi dell'architettura, mostrati come diagramma a flusso */
  flow: string[];
  link?: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type Contact = {
  label: string;
  value: string;
  href: string;
};

export const profile = {
  name: "Gabriele Menghi",
  role: "Software Engineer",
  location: "Rimini · San Marino",
  /** Serve solo a calcolare l'età nella chat */
  birthDate: "2001-06-08",
  headline: "Costruisco software completo, dal database al deploy, con l'AI come compagno di lavoro.",
  typedRoles: ["Software Engineer", "Full-stack Developer", ".NET · Angular · Next.js", "AI-assisted development"],
  about: [
    "Sono un Software Engineer con 3 anni di esperienza tra backend (C#/.NET, PHP) e frontend (Angular, Next.js), laureato in Ingegneria e Scienze Informatiche all'Università di Bologna.",
    "Ho lavorato su architetture a microservizi con Docker e Kubernetes. Oggi porto progetti dall'idea alla produzione usando gli agenti AI di coding come acceleratore, tenendo io le decisioni, i test e la qualità.",
  ],
  /** Percorso di un CV pubblicabile in public/ (senza indirizzo e telefono); null nasconde il pulsante */
  cvUrl: "/cv.pdf" as string | null,
  available: true,
};

export const projects: Project[] = [
  {
    slug: "razor-gestionale",
    title: "Razor Gestionale",
    tagline: "Gestionale e prenotazioni online per una barberia di Riccione.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Expo", "Docker"],
    problem:
      "La barberia aveva solo un sito vetrina: agenda, prenotazioni e clienti si gestivano al telefono e a mano.",
    solution:
      "Un sito con gestionale e area cliente: agenda dei barbieri, prenotazione online in tre passi con approvazione del barbiere, email e SEO. Accanto, l'app nativa per iPhone e Android con le notifiche push, in fase di rilascio sugli store. Gira su un VPS con deploy automatico da GitHub Actions.",
    ai: "Sviluppato con Claude Code come pair programmer. Un piano di sviluppo, un registro con oltre 120 decisioni documentate e test automatici (unit, su PostgreSQL ed end-to-end con Playwright) guidano e verificano il lavoro dell'agente.",
    results: [
      "Prenotazione in tre passi con presa in carico atomica",
      "App nativa con notifiche push cifrate",
      "Accesso unico, con aree separate per staff e clienti",
      "Deploy automatico su VPS con monitoraggio",
    ],
    flow: ["Cliente / Staff", "Caddy", "Next.js", "PostgreSQL", "Worker", "Email · Push"],
  },
  {
    slug: "app-mobile",
    title: "App mobile multigiocatore",
    tagline: "Gioco di gruppo in tempo reale per iPhone e Android, progetto personale.",
    tags: ["TypeScript", "React", "Capacitor", "Node.js", "WebSocket"],
    problem:
      "Far giocare insieme un gruppo di persone, ognuna dal proprio telefono, con lo stato della partita sempre allineato e senza che un giocatore possa scoprire le informazioni riservate agli altri.",
    solution:
      "Un'app per iPhone e Android pubblicata su App Store e Google Play, ideata e sviluppata in autonomia. Il server Node.js tiene lo stato della partita: i telefoni inviano solo azioni via WebSocket e ognuno riceve soltanto ciò che può vedere. Ci sono anche account facoltativi e acquisti in-app.",
    ai: "Sviluppata con Claude Code. Decisioni di progetto documentate, test automatici e controlli in CI verificano il lavoro dell'agente.",
    results: [
      "Pubblicata su App Store e Google Play",
      "Partite in tempo reale via WebSocket",
      "Un solo codice per iPhone, Android e web",
      "Test automatici e deploy da GitHub Actions",
    ],
    flow: ["App iOS / Android", "WebSocket", "Server Node.js", "Vista per giocatore"],
  },
  {
    slug: "portfolio",
    title: "Questo sito",
    tagline: "Portfolio interattivo con chat e modalità terminale.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Docker"],
    problem:
      "Un curriculum in PDF non mostra come lavoro. Un chatbot su API a pagamento avrebbe costi che crescono con le visite, e un modello sul server ruberebbe memoria agli altri progetti del VPS.",
    solution:
      "Un sito con casi di studio, una modalità terminale e una chat che risponde sulle mie esperienze, pubblicato sul mio VPS con Docker in meno di 256 MB di memoria.",
    ai: "Progettato e sviluppato con Claude Code, dalla scelta dello stile al deploy. La chat invece gira tutta in locale: un algoritmo domande→risposte confronta la domanda con una raccolta di domande scritte a mano (TF-IDF su parole e frammenti di parole, con correzione dei refusi) e risponde solo con informazioni verificate. Nessun modello, nessuna API.",
    results: ["Zero costi per risposta", "Risposte basate solo su dati verificati"],
    flow: ["Domanda", "Correzione refusi", "Confronto TF-IDF", "Risposta + suggerimenti"],
  },
];

export const experiences: Experience[] = [
  {
    role: "Sviluppatore software",
    company: "2Digit S.r.l.",
    period: "apr 2026 — oggi",
    summary: "San Marino. Sviluppo di gestionali e applicazioni web.",
    highlights: [
      "Sviluppo di gestionali in PHP",
      "Progetti interamente in JavaScript: Node.js per il backend, Next.js per il frontend",
      "Uso di assistenti AI di coding a supporto dello sviluppo",
    ],
  },
  {
    role: "Sviluppatore software",
    company: "Fortech S.r.l.",
    period: "giu 2023 — apr 2026",
    summary: "Rimini. Team di sei persone focalizzato sullo sviluppo backend.",
    highlights: [
      "SaaS multi-tenant per gestire prodotti, ordini, fornitori e vendita in negozio",
      "Sviluppo backend in C# / .NET",
      "Sviluppo frontend con Angular",
      "Microservizi con Docker e Kubernetes; utilizzo di MongoDB ed Elasticsearch",
      "Progettazione e documentazione di API con Swagger / OpenAPI",
      "Testing, versionamento con Git e pratiche di CI/CD",
    ],
  },
  {
    role: "Esame di Stato",
    company: "Ingegnere dell'Informazione, sezione B",
    period: "2023",
    summary: "Superato, in attesa del certificato.",
    highlights: [],
  },
  {
    role: "Laurea triennale in Ingegneria e Scienze Informatiche",
    company: "Università di Bologna, campus di Cesena",
    period: "set 2020 — ott 2023",
    summary: "Voto di laurea 102/110.",
    highlights: [],
  },
  {
    role: "Diploma di scuola superiore",
    company: "I.T.E.S. R. Valturio, Rimini",
    period: "2015 — 2020",
    summary: "Diplomato con 100 e lode.",
    highlights: [],
  },
];

export const skills: SkillGroup[] = [
  { name: "Linguaggi", items: ["C#", "TypeScript", "JavaScript", "PHP", "SQL", "HTML / CSS"] },
  { name: "Framework", items: [".NET", "Node.js", "Angular", "Next.js", "React", "Tailwind CSS"] },
  { name: "Dati & DevOps", items: ["SQL Server", "MySQL", "PostgreSQL", "MongoDB", "Elasticsearch", "RabbitMQ", "Docker", "Kubernetes", "Git", "CI/CD", "Swagger / OpenAPI"] },
  { name: "AI", items: ["Claude Code", "Sviluppo con agenti AI", "Revisione del codice generato"] },
];

export const languages = ["Italiano (madrelingua)", "Inglese (B2)"];

export const contacts: Contact[] = [
  { label: "Email", value: "gabry.menghi01@gmail.com", href: "mailto:gabry.menghi01@gmail.com" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/gabriele-menghi-505787296",
    href: "https://linkedin.com/in/gabriele-menghi-505787296",
  },
  { label: "GitHub", value: "github.com/GabrieleMenghi", href: "https://github.com/GabrieleMenghi" },
];
