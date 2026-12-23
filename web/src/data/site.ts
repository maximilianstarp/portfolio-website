// Master-Datensatz: alle Fakten an einer Stelle. Seiten filtern nur, sie erfinden nichts.
// Pflege: einmal pro Quartal `updated`, `now` und neue Stationen anpassen.

export const site = {
  name: 'Maximilian Starp',
  title: 'Maximilian Starp — Physik, Mathematik, Policy',
  description:
    'Physik- und Mathematikstudent in Bonn. Quantitative Modellierung, robuste Software-Systeme und wirtschaftspolitische Analyse.',
  location: 'Bonn',
  email: 'maximilian@starp.email',
  github: 'https://github.com/maximilianstarp',
  linkedin: 'https://www.linkedin.com/in/max-starp',
  updated: '12/2026',
};

// Backlog-Seiten: erst auf true setzen, wenn ein belastbares Kernartefakt steht.
export const flags = {
  ventures: false,
  books: false,
};

// Impressum (§ 5 DDG). Ladungsfähige Anschrift vor dem Livegang eintragen.
export const legal = {
  name: 'Maximilian Starp',
  address: [] as string[], // z. B. ['Straße Nr.', 'PLZ Ort']
  hoster: 'Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen',
};

export type Strand = 'academics' | 'industry' | 'policy';

export const nav = [
  { href: '/projects', label: 'Projekte' },
  { href: '/academics', label: 'Academics' },
  { href: '/policy', label: 'Policy' },
  ...(flags.ventures ? [{ href: '/ventures', label: 'Ventures' }] : []),
  ...(flags.books ? [{ href: '/books', label: 'Bücher' }] : []),
  { href: '/cv', label: 'CV & Kontakt' },
];

export const now = [
  '1. Studienjahr im Doppelstudium Physik & Mathematik (Nebenfach VWL), Universität Bonn',
  'Jahrgang 2026/27 der Talentschmiede.NRW',
  'Co-Koordination der Denkfabrik der JU Bonn',
  'In Arbeit: Grade Tracker (Beta) und ein drittes Software-Projekt',
];

export const domains = [
  {
    kicker: '01',
    title: 'Academics & Research',
    text: 'Doppelstudium Physik und Mathematik mit VWL. Numerik, Simulation und methodische Strenge — vom Jülicher Forschungspraktikum bis zur Studienstiftung.',
    href: '/academics',
  },
  {
    kicker: '02',
    title: 'Quantitative & Systems',
    text: 'Software, die im Betrieb hält: Datenpipelines, Optimierer und Echtzeit-Steuerung. Architekturentscheidungen statt Tool-Listen.',
    href: '/projects',
  },
  {
    kicker: '03',
    title: 'Policy & Strategy',
    text: 'Briefings im Bundestag, Antragsarbeit in der JU Bonn, Talentschmiede.NRW. Sachliche Analyse an der Schnittstelle von Ökonomie und Institutionen.',
    href: '/policy',
  },
];

// ---------------------------------------------------------------------------
// Projekte (Case Studies). Reihenfolge = Reihenfolge auf der Website.
// ---------------------------------------------------------------------------

export type Project = {
  slug: string;
  title: string;
  year: string;
  status: 'live' | 'in-progress' | 'archived';
  oneLiner: string;
  stack: string[];
  repo?: string;
  problem: string;
  method: string[];
  tradeoffs: string[];
  result: string[];
  strands: Strand[];
};

export const projects: Project[] = [
  {
    slug: 'energy-poverty',
    title: 'Energiearmut & Energiewende',
    year: '2026',
    status: 'live',
    oneLiner:
      'Python-Pipeline über 30 Jahre Haushaltsenergiedaten (1995–2025): Wie stark treiben Steuern, Umlagen und Netzentgelte die Energiearmut?',
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter', 'Eurostat'],
    repo: 'https://github.com/maximilianstarp/EnergyPoverty',
    problem:
      'Der Ausbau erneuerbarer Energien gilt als technischer Erfolg. Offen ist, wer die fiskalische Umsetzung bezahlt: Energiearmut (mehr als 10 % des Nettoäquivalenzeinkommens für Energie) stieg im Betrachtungszeitraum von rund 2 % auf rund 12 % der Bevölkerung.',
    method: [
      'Reproduzierbare Pipeline von Eurostat-Rohdaten bis zu den Grafiken in einem Notebook',
      'Zerlegung des Strompreises in Netto-Preis sowie staatlich induzierte Bestandteile (Steuern, Umlagen, Netzentgelte)',
      'Kontrafaktische Rechnung: Anteil energiearmer Haushalte ohne Abgabenlast',
    ],
    tradeoffs: [
      '10-%-Schwelle als etablierte, aber grobe Definition: sensibel gegenüber Haushaltsgröße und Region',
      'Nahezu preisunelastische Nachfrage angenommen; gilt kurzfristig, langfristig weniger',
      'Aggregierte Statistik statt Mikrodaten: Aussagen über Verteilungen, nicht über Einzelhaushalte',
    ],
    result: [
      'Ohne Steuern und Umlagen läge die Zahl energiearmer Haushalte um etwa zwei Drittel niedriger',
      'Split-Incentive: Mieter mit geringem Einkommen können nicht in Effizienz investieren und tragen die Preissteigerung voll',
      'Bewertung fiskalpolitischer Instrumente zur Entlastung einkommensschwacher Haushalte (Paper als PDF im Repo)',
    ],
    strands: ['industry', 'policy', 'academics'],
  },
  {
    slug: 'spotting-system',
    title: 'SpotSystem',
    year: '2023/24',
    status: 'live',
    oneLiner:
      'Kamerageführte Moving-Head-Steuerung für Live-Events: unter 300 € statt rund 15.000 € für eine kommerzielle Verfolger-Lösung.',
    stack: ['Python', 'C++ / Arduino', 'LiDAR', 'sACN / DMX', 'NDI', 'GrandMA3'],
    repo: 'https://github.com/maximilianstarp/SpottingSystem',
    problem:
      'Verfolgerscheinwerfer brauchen entweder eine Person am Gerät oder teure Tracking-Systeme. Gesucht war eine Lösung, bei der ein Operator nur eine Kamera schwenkt und das Licht automatisch denselben Punkt trifft.',
    method: [
      'Kamera mit Pan/Tilt in einem umgebauten Moving Head, gesteuert per Gamepad',
      'LiDAR misst die Distanz; aus Winkeln und Distanz folgt per Vektorgeometrie der 3D-Zielpunkt',
      'Rückrechnung der Pan/Tilt-Winkel für den Licht-Moving-Head und Ausgabe als DMX über sACN an eine GrandMA3-Node',
      'Verteilte Knoten (Kamera, Controller, Server) mit klar getrennten Aufgaben, Live-Bild per NDI',
    ],
    tradeoffs: [
      'Ein Distanzsensor statt Stereo-Vision: robust und günstig, aber nur ein Messpunkt',
      'Kalibrierung der Gerätepositionen bleibt ein manueller Schritt vor jeder Show',
      'Latenz durch die Kette Sensor → Rechnung → DMX; für Bühnentempo ausreichend, nicht für schnelle Sportszenen',
    ],
    result: [
      '1. Platz Dr. Hans Riegel-Fachpreis Informatik 2024',
      'Facharbeit (DE/EN) und Code öffentlich, CI im Repository',
      'Im Veranstaltungsbetrieb des Ton- und Lichttechnik-Teams eingesetzt',
    ],
    strands: ['industry', 'academics'],
  },
  {
    slug: 'planer-pro',
    title: 'PlannerPro',
    year: '2025',
    status: 'live',
    oneLiner:
      'Stundenplan-Optimierer: erzeugt jede gültige Kombination aus Vorlesungen, Übungs- und Laborgruppen und rankt sie nach Planqualität.',
    stack: ['Python', 'Flask', 'Next.js', 'TypeScript', 'Docker'],
    repo: 'https://github.com/maximilianstarp/PlanerPro',
    problem:
      'Bei fünf Modulen mit je drei Übungsgruppen gibt es bereits 3⁵ = 243 mögliche Stundenpläne. Von Hand Konflikte zu prüfen und den Plan mit den wenigsten Lücken zu finden, ist praktisch unmöglich.',
    method: [
      'Vollständige Enumeration aller Gruppen-Kombinationen statt Heuristik — bei realistischen Größen exakt und schnell genug',
      'Bewertungsfunktion für Konflikte und Freistunden, Ergebnis als Rangliste',
      'Getrenntes Backend (Flask) und Frontend (Next.js), CI auf GitHub',
    ],
    tradeoffs: [
      'Exhaustive Suche wächst exponentiell; für ein Semester unkritisch, für ganze Fakultäten nicht',
      'Die Bewertungsfunktion kodiert Präferenzen (Lücken, Tagesbeginn), die nicht für jeden gleich sind',
    ],
    result: ['Lauffähige Web-App mit Rangliste und markierten Konflikten', 'Open Source unter MIT-Lizenz'],
    strands: ['industry'],
  },
  {
    slug: 'grade-tracker',
    title: 'Grade Tracker',
    year: '2025/26',
    status: 'in-progress',
    oneLiner:
      'Selbst gehostetes System für Noten, Module und Zulassungsvoraussetzungen über mehrere Studiengänge hinweg.',
    stack: ['Python', 'Flask', 'PostgreSQL', 'Next.js', 'TypeScript', 'Docker Compose'],
    repo: 'https://github.com/maximilianstarp/GradeTracker',
    problem:
      'Im Doppelstudium zählen Module in mehreren Studiengängen unterschiedlich, werden zu Kombimodulen zusammengefasst, und die Klausurzulassung hängt an mehreren wöchentlichen Übungsserien. Eine Tabelle bildet das nicht sauber ab.',
    method: [
      'Datenmodell, in dem ein Modul in mehreren Studiengängen angerechnet und zu Kombimodulen zusammengeführt werden kann',
      'Bis zu drei Prüfungsversuche pro Modul, ECTS-gewichteter Schnitt je Studiengang und gesamt',
      'Mehrbenutzerbetrieb mit E-Mail-Verifikation, Passwort-Reset und Rate-Limiting',
    ],
    tradeoffs: [
      'Relationales Schema statt Dokumenten-Store: mehr Aufwand vorab, dafür konsistente Anrechnungslogik',
      'Self-Hosting bewusst gewählt (Datenhoheit), dafür Betrieb, Backups und Updates in eigener Verantwortung',
    ],
    result: [
      'Container laufen als Non-Root, Fail-fast-Konfiguration in Produktion, Backup-Konzept dokumentiert',
      'Beta-Betrieb; Architektur und Weiterentwicklung im Repository',
    ],
    strands: ['industry'],
  },
];

// ---------------------------------------------------------------------------
// Stationen
// ---------------------------------------------------------------------------

export type Entry = {
  period: string;
  title: string;
  org?: string;
  points?: string[];
  strands: Strand[];
};

export const education: Entry[] = [
  {
    period: '09/2025 – heute',
    title: 'Doppelstudium B.Sc. Physik & B.Sc. Mathematik',
    org: 'Rheinische Friedrich-Wilhelms-Universität Bonn',
    points: ['Nebenfach in beiden Studiengängen: Volkswirtschaftslehre'],
    strands: ['academics', 'industry', 'policy'],
  },
  {
    period: '08/2017 – 06/2025',
    title: 'Abitur (1,0)',
    org: 'Norbert-Gymnasium Knechtsteden',
    points: [
      'Abiturpreise der Deutschen Mathematiker-Vereinigung und der Deutschen Physikalischen Gesellschaft',
      'Norbert-Preis für besonderes soziales Engagement',
    ],
    strands: ['academics', 'industry', 'policy'],
  },
];

export const scholarships: Entry[] = [
  {
    period: '01/2026 – heute',
    title: 'Studienstiftung des deutschen Volkes',
    points: [
      'Aufnahme aufgrund akademischer Leistungen und zivilgesellschaftlichen Engagements',
      'Sprachförderung: vierwöchiger Aufenthalt in Dublin (09/2026)',
    ],
    strands: ['academics', 'industry', 'policy'],
  },
  {
    period: '09/2024 – heute',
    title: 'Dr. Hans-Riegel-Stiftung',
    points: ['Förderung im Programm „MINT-Tank“ mit Fachseminaren und Netzwerk aus Wissenschaft und Wirtschaft'],
    strands: ['academics', 'industry'],
  },
];

export const research: Entry[] = [
  {
    period: '06/2023',
    title: 'Forschungspraktikum',
    org: 'Forschungszentrum Jülich, Institute for Theoretical Physics',
    points: ['Computersimulationen zur numerischen Lösung der Schrödinger-Gleichung'],
    strands: ['academics', 'industry'],
  },
  {
    period: '08/2024',
    title: 'Deutsche SchülerAkademie',
    org: 'Bildung & Begabung',
    points: ['Kurs Quantenphysik'],
    strands: ['academics'],
  },
  {
    period: '07/2024',
    title: 'Harvard Pre-College Summer School',
    points: ['Astronomie; abgeschlossen mit „All Requirements Met“'],
    strands: ['academics'],
  },
  {
    period: '01/2023 – 01/2025',
    title: 'Norbert-Akademie Knechtsteden',
    points: ['Zwei Jahre BWL/VWL, Rhetorik und Projektmanagement mit Facharbeit (1,0)'],
    strands: ['academics', 'industry'],
  },
];

// Vorbereitete Slots für künftige Stationen (werden angezeigt, solange leer: nein).
export const upcomingAcademic: string[] = [];

export const work: Entry[] = [
  {
    period: '03/2026 – 04/2026',
    title: 'Praktikum im Deutschen Bundestag',
    org: 'Büro MdB Carl-Philipp Sassenrath',
    points: [
      'Politische Briefings, Sprechzettel und Hintergrundvermerke für Ausschuss- und Arbeitsgruppensitzungen',
      'Entwicklung von Recherche- und Analyse-Tools in Python zur Medienauswertung',
      'Bürgerkommunikation, Organisation und Nachbereitung parlamentarischer Termine',
    ],
    strands: ['policy', 'industry'],
  },
  {
    period: '02/2023 – heute',
    title: 'Technische Betreuung Livestream',
    org: 'TSV Bayer Dormagen Handball (2. Bundesliga)',
    points: ['Livestream-Management bei Heimspielen'],
    strands: ['industry'],
  },
  {
    period: '07/2022',
    title: 'Praktikum',
    org: 'Siemens AG',
    points: ['Softwareentwicklung und Industrierobotik'],
    strands: ['industry'],
  },
  {
    period: '12/2022 – 12/2024',
    title: 'Leitung Ton- und Lichttechnik-Team',
    org: 'Norbert-Gymnasium Knechtsteden',
    points: [
      'Verantwortung für Technik bei schulischen und externen Veranstaltungen, Führung von rund 40 Schülerinnen und Schülern',
      'Co-Moderation der Feier zum 30-jährigen Bestehen des Teams',
    ],
    strands: ['industry'],
  },
];

export const policy: Entry[] = [
  {
    period: '03/2026 – 04/2026',
    title: 'Deutscher Bundestag',
    org: 'Büro MdB Carl-Philipp Sassenrath',
    points: [
      'Briefings, Sprechzettel und Hintergrundvermerke für Ausschuss- und Arbeitsgruppensitzungen',
      'Python-Tools zur systematischen Medienauswertung',
      'Bürgerkommunikation und Aufbereitung politischer Inhalte',
    ],
    strands: ['policy'],
  },
  {
    period: '10/2025 – heute',
    title: 'Junge Union Bonn',
    points: [
      'Stellvertretender Vorsitzender im Stadtbezirk Bonn-Zentral',
      'Co-Koordinator der Denkfabrik, mitverantwortlich für die Ausarbeitung politischer Anträge',
    ],
    strands: ['policy'],
  },
  {
    period: '2026 – 2027',
    title: 'Talentschmiede.NRW',
    org: 'CDU NRW & Junge Union NRW',
    points: [
      'Einjähriges Nachwuchsförderprogramm, Jahrgang 2026/27',
      'Seminare zu Strategie & Rhetorik, Sozialer Marktwirtschaft, KI & Social Media; individuelles Mentoring',
    ],
    strands: ['policy'],
  },
  {
    period: '11/2026',
    title: 'Jugendlandtag NRW',
    org: 'Abgeordnetenbüro Christos Katzidis',
    strands: ['policy'],
  },
];

export const policyTopics = [
  'Energiepolitik und Verteilungswirkungen der Energiewende',
  'Soziale Marktwirtschaft und Fiskalpolitik',
  'Digitalisierung, Daten und KI in Verwaltung und Politik',
  'Wissenschafts- und Forschungspolitik',
];

export const awards: Entry[] = [
  {
    period: '2024',
    title: '1. Platz Dr. Hans Riegel-Fachpreis Informatik',
    points: ['Facharbeit „Implementierung einer Software zur kamerageführten Steuerung eines Movingheads“'],
    strands: ['academics', 'industry'],
  },
  {
    period: '2020',
    title: 'International Junior Science Olympiad — 3. Runde',
    strands: ['academics'],
  },
  {
    period: '2019',
    title: '2. Platz Jugend forscht, Landeswettbewerb NRW (Physik)',
    points: ['„Warm-Energy — Bau eines Aufwindkraftwerks“'],
    strands: ['academics'],
  },
];

export const skills = [
  { label: 'Sprachen', items: ['Python (Pandas, NumPy, SciPy, Matplotlib)', 'TypeScript / JavaScript', 'C/C++ (Mikrocontroller)', 'LaTeX'] },
  { label: 'Systeme', items: ['Flask', 'Next.js', 'PostgreSQL', 'Docker', 'Git / CI'] },
  { label: 'Sprachen (natürlich)', items: ['Deutsch (Muttersprache)', 'Englisch: Cambridge C1 Advanced, IELTS Academic 7.5'] },
];

// CV-Varianten. `file` erst eintragen, wenn das PDF unter public/cv/ liegt.
export const cvVariants: { strand: Strand; title: string; focus: string; file?: string }[] = [
  {
    strand: 'academics',
    title: 'Academics & Research',
    focus: 'Stipendien, Forschungspraktika, Summer Schools, Fellowships',
  },
  {
    strand: 'industry',
    title: 'Industry, Quant & Tech',
    focus: 'Praktika, Werkstudentenstellen, Analyst-, Tech- und Ops-Rollen',
  },
  {
    strand: 'policy',
    title: 'Policy & Public Affairs',
    focus: 'Abgeordnetenbüros, Verbände, Thinktanks, Stiftungsprogramme',
  },
];
