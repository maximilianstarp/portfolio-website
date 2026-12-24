// Life-Thread-Graph: fünf Stränge, Knoten und Kanten an einer Stelle.
//
// Pflege:
// - Texte jeweils Deutsch und Englisch (L).
// - `at` ist ein Dezimaljahr und bestimmt Reihenfolge und Spalte im Graph
//   (Kindheit: < 2019; Ziele landen immer in der Spalte „Ziel“).
// - `visibility: 'private'` wird nie gerendert und nie an den Browser geschickt.
//   ACHTUNG: Das Repository ist öffentlich. Was hier steht, ist auf GitHub lesbar,
//   auch wenn die Website es nicht zeigt. Echte interne Notizen gehören nicht hierher.
// - Artefakte ohne `href` erscheinen als „folgt“.
// - Platzhalter stehen in eckigen Klammern [ … ] und sind mit TODO markiert.
import { same, type L } from '../i18n';

export type StrandKey = 'science' | 'math' | 'economics' | 'community' | 'politics';
export type Status = 'past' | 'current' | 'goal';
export type Tier = 'origin' | 'core' | 'flagship';

export type GraphNode = {
  id: string;
  title: L;
  strand: StrandKey;
  period: L;
  at: number;
  status: Status;
  tier: Tier;
  visibility: 'public' | 'private';
  summary: L;
  context: L;
  impact: L;
  artifacts: { label: L; href?: string }[];
  tags: string[];
};

export type Edge = { from: string; to: string; type: 'progression' | 'intersection'; label?: L };

export const strands: { key: StrandKey; label: L; short: L; page: string }[] = [
  { key: 'science', label: { de: 'Naturwissenschaft & Physik', en: 'Science & physics' }, short: { de: 'Physik', en: 'Physics' }, page: '/academics' },
  { key: 'math', label: { de: 'Mathematik & Modellierung', en: 'Mathematics & modelling' }, short: { de: 'Mathe', en: 'Maths' }, page: '/academics' },
  { key: 'economics', label: { de: 'Wirtschaft & Empirie', en: 'Economics & empirics' }, short: { de: 'Wirtschaft', en: 'Economics' }, page: '/economics' },
  { key: 'community', label: { de: 'Engagement & Leadership', en: 'Community & leadership' }, short: { de: 'Engagement', en: 'Community' }, page: '/policy' },
  { key: 'politics', label: { de: 'Politik & Institutionen', en: 'Politics & institutions' }, short: { de: 'Politik', en: 'Politics' }, page: '/policy' },
];

const caseSpot = { label: { de: 'Case Study: SpotSystem', en: 'Case study: SpotSystem' }, href: '/projects/spotting-system' };
const caseEnergy = { label: { de: 'Case Study: Energiearmut', en: 'Case study: energy poverty' }, href: '/projects/energy-poverty' };
const caseStimmen = { label: { de: 'Case Study: Stimmen für den Dienst', en: 'Case study: Stimmen für den Dienst' }, href: '/projects/stimmen-fuer-den-dienst' };
const gitSpot = { label: { de: 'Code & Facharbeit (GitHub)', en: 'Code & thesis (GitHub)' }, href: 'https://github.com/maximilianstarp/SpottingSystem' };
const gitEnergy = { label: { de: 'Code & Paper (GitHub)', en: 'Code & paper (GitHub)' }, href: 'https://github.com/maximilianstarp/EnergyPoverty' };
const follows = (de: string, en: string) => ({ label: { de, en } });

export const nodes: GraphNode[] = [
  // --- A: Naturwissenschaft & Physik ---------------------------------------
  {
    id: 'sci-curiosity',
    title: { de: 'Chemiebaukasten & Herbstblätter', en: 'Chemistry set & autumn leaves' },
    strand: 'science',
    period: { de: 'Kindheit', en: 'Childhood' },
    at: 2012,
    status: 'past',
    tier: 'origin',
    visibility: 'public',
    summary: { de: 'Ein Chemiebaukasten und die Frage, warum Blätter im Herbst bunt werden.', en: 'A chemistry set and the question of why leaves change colour in autumn.' },
    context: {
      de: 'Der Baum baut das grüne Chlorophyll ab, darunter werden die gelben und orangen Carotinoide sichtbar, die die ganze Zeit da waren.',
      en: 'The tree breaks down its green chlorophyll, and the yellow and orange carotenoids that were there all along become visible.',
    },
    impact: { de: 'Geblieben ist weniger die Antwort als die Erfahrung, dass man so etwas herausfinden kann.', en: 'What stayed was less the answer than the discovery that you can find these things out.' },
    artifacts: [],
    tags: ['Neugier'],
  },
  {
    id: 'sci-jufo-1',
    title: { de: 'Jugend forscht I: Aufwindkraftwerk', en: 'Jugend forscht I: solar updraft tower' },
    strand: 'science',
    period: same('2019'),
    at: 2019.2,
    status: 'past',
    tier: 'core',
    visibility: 'public',
    summary: { de: '„Warm-Energy“: ein selbst gebautes Aufwindkraftwerk, 2. Platz im Landeswettbewerb NRW Physik.', en: '“Warm-Energy”: a self-built solar updraft tower, 2nd place in physics at the NRW state round.' },
    context: { de: 'Erstes eigenes Forschungsprojekt: Frage stellen, bauen, messen, verbessern.', en: 'First independent research project: ask, build, measure, improve.' },
    impact: { de: '2. Platz, Jugend forscht Landeswettbewerb NRW (Physik).', en: '2nd place, Jugend forscht NRW state competition (physics).' },
    artifacts: [follows('Projektbericht', 'Project report')],
    tags: ['Experiment', 'Energie'],
  },
  {
    // TODO: Titel, Jahr, Thema und Ergebnis der zweiten Jugend-forscht-Arbeit eintragen.
    id: 'sci-jufo-2',
    title: { de: 'Jugend forscht II: [Projekttitel]', en: 'Jugend forscht II: [project title]' },
    strand: 'science',
    period: same('[Jahr]'),
    at: 2020.6,
    status: 'past',
    tier: 'core',
    visibility: 'public',
    summary: { de: '[Ein Satz: Fragestellung und Ergebnis der zweiten Arbeit.]', en: '[One sentence: question and result of the second project.]' },
    context: { de: '[Worum ging es, was war neu gegenüber der ersten Arbeit?]', en: '[What was it about, and what was new compared with the first project?]' },
    impact: { de: '[Platzierung / Ergebnis]', en: '[Placement / result]' },
    artifacts: [follows('Projektbericht', 'Project report')],
    tags: ['Experiment'],
  },
  {
    id: 'sci-siemens',
    title: { de: 'Praktikum Siemens', en: 'Internship, Siemens' },
    strand: 'science',
    period: same('07/2022'),
    at: 2022.5,
    status: 'past',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Softwareentwicklung und Industrierobotik bei der Siemens AG.', en: 'Software development and industrial robotics at Siemens AG.' },
    context: { de: 'Erster Einblick, wie Software in der Industrie echte Maschinen steuert.', en: 'A first look at how software controls real machines in industry.' },
    impact: { de: 'Mitarbeit an Software für Industrieroboter.', en: 'Contributed to software for industrial robots.' },
    artifacts: [],
    tags: ['Robotik', 'Software'],
  },
  {
    id: 'sci-juelich',
    title: { de: 'Forschungszentrum Jülich', en: 'Forschungszentrum Jülich' },
    strand: 'science',
    period: same('06/2023'),
    at: 2023.4,
    status: 'past',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Forschungspraktikum am Institut für Theoretische Physik: die Schrödinger-Gleichung numerisch gelöst.', en: 'Research internship at the Institute for Theoretical Physics: solving the Schrödinger equation numerically.' },
    context: { de: 'Simulationen in Python, betreut am Institut für Theoretische Physik.', en: 'Python simulations, supervised at the Institute for Theoretical Physics.' },
    impact: { de: 'Erste numerische Physik auf Forschungsniveau: Diskretisierung, Stabilität, Visualisierung.', en: 'First research-level numerical physics: discretisation, stability, visualisation.' },
    artifacts: [],
    tags: ['Numerik', 'Python', 'Quantenmechanik'],
  },
  {
    id: 'sci-lk',
    title: { de: 'Physik-Leistungskurs', en: 'Advanced physics (Abitur)' },
    strand: 'science',
    period: same('2023 – 2025'),
    at: 2023.7,
    status: 'past',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Physik als Leistungskurs, Abitur 1,0 mit dem Abiturpreis der DPG.', en: 'Physics as an advanced course; Abitur grade 1.0 with the German Physical Society award.' },
    context: { de: 'Norbert-Gymnasium Knechtsteden.', en: 'Norbert-Gymnasium Knechtsteden.' },
    impact: { de: 'Abiturpreis der Deutschen Physikalischen Gesellschaft.', en: 'School-leaving award of the German Physical Society (DPG).' },
    artifacts: [],
    tags: ['Schule'],
  },
  {
    id: 'sci-summer',
    title: { de: 'Deutsche SchülerAkademie & Harvard', en: 'German Pupils Academy & Harvard' },
    strand: 'science',
    period: same('07 – 08/2024'),
    at: 2024.6,
    status: 'past',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Ein Sommer mit Astronomie an der Harvard Pre-College Summer School und Quantenphysik an der Deutschen SchülerAkademie.', en: 'One summer with astronomy at Harvard Pre-College and quantum physics at the German Pupils Academy.' },
    context: { de: 'Harvard: Astronomie, abgeschlossen mit „All Requirements Met“. DSA: Kurs Quantenphysik (Bildung & Begabung).', en: 'Harvard: astronomy, completed with “All Requirements Met”. DSA: quantum physics course (Bildung & Begabung).' },
    impact: { de: 'Physik auf Universitätsniveau, international und auf Englisch.', en: 'University-level physics, international and in English.' },
    artifacts: [],
    tags: ['Astronomie', 'Quantenphysik'],
  },
  {
    id: 'sci-study',
    title: { de: 'Physik-Studium', en: 'Physics degree' },
    strand: 'science',
    period: { de: 'seit 09/2025', en: 'since 09/2025' },
    at: 2025.7,
    status: 'current',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'B.Sc. Physik an der Universität Bonn, parallel zur Mathematik, gefördert von der Studienstiftung.', en: 'B.Sc. physics at the University of Bonn, in parallel with mathematics, supported by the German Academic Scholarship Foundation.' },
    context: { de: 'Doppelstudium mit Nebenfach Volkswirtschaftslehre.', en: 'Double degree with an economics minor.' },
    impact: { de: 'Ziel: Master und Promotion in einem numerisch-theoretischen Feld.', en: 'Aim: a master’s and a PhD in a numerical or theoretical field.' },
    artifacts: [{ label: { de: 'Studium & Förderung', en: 'Studies & scholarships' }, href: '/academics' }],
    tags: ['Studium', 'Studienstiftung'],
  },
  {
    id: 'sci-cern',
    title: { de: 'Praktikum am CERN', en: 'Internship at CERN' },
    strand: 'science',
    period: { de: 'Ziel', en: 'Goal' },
    at: 2028,
    status: 'goal',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Forschung an der Schnittstelle von Experiment, Daten und Software.', en: 'Research where experiment, data and software meet.' },
    context: { de: '[Welches Programm, welcher Zeitraum, welches Experiment?]', en: '[Which programme, which period, which experiment?]' },
    impact: { de: '[Was soll dort entstehen?]', en: '[What should come out of it?]' },
    artifacts: [],
    tags: ['Ziel'],
  },

  // --- B: Mathematik & Modellierung ----------------------------------------
  {
    id: 'math-origin',
    title: { de: 'Mathematisch beschreiben', en: 'Describing things mathematically' },
    strand: 'math',
    period: { de: 'Kindheit', en: 'Childhood' },
    at: 2013,
    status: 'past',
    tier: 'origin',
    visibility: 'public',
    summary: { de: 'Pythagoras und Dreisatz: die Entdeckung, dass sich die Welt in Formeln fassen lässt.', en: 'Pythagoras and the rule of three: discovering that the world can be put into formulas.' },
    context: { de: '[Ein konkreter Moment, in dem Mathematik plötzlich etwas Echtes beschrieben hat.]', en: '[A concrete moment when mathematics suddenly described something real.]' },
    impact: { de: 'Der Anfang von allem, was später Modellierung heißt.', en: 'The start of everything later called modelling.' },
    artifacts: [],
    tags: ['Neugier'],
  },
  {
    // TODO: Wettbewerbe und Platzierungen prüfen (Känguru: Jahr, Klassenstufe, Ergebnis).
    id: 'math-contests',
    title: { de: 'Mathe-Wettbewerbe', en: 'Maths competitions' },
    strand: 'math',
    period: same('[Jahre]'),
    at: 2018,
    status: 'past',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Känguru der Mathematik: [1. Platz, Jahr, Klassenstufe].', en: 'Mathematical Kangaroo: [1st place, year, grade].' },
    context: { de: '[Weitere Wettbewerbe und Runden.]', en: '[Other competitions and rounds.]' },
    impact: { de: '[Ergebnis in einem Satz.]', en: '[Result in one sentence.]' },
    artifacts: [],
    tags: ['Wettbewerb'],
  },
  {
    id: 'math-coding',
    title: { de: 'Programmieren, selbst beigebracht', en: 'Self-taught programming' },
    strand: 'math',
    period: same('2020 – 2022'),
    at: 2020.3,
    status: 'past',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Im Corona-Lockdown angefangen; aus dem Zeitvertreib wurde ein Werkzeug.', en: 'Started during the pandemic lockdown; the pastime became a tool.' },
    context: { de: '[Erste Projekte: womit hast du angefangen?] Heute: Python, TypeScript, Rust, C/C++ für Mikrocontroller.', en: '[First projects: what did you start with?] Today: Python, TypeScript, Rust, C/C++ for microcontrollers.' },
    impact: { de: 'Grundlage für Simulation, Datenanalyse und alle späteren Systeme.', en: 'The foundation for simulation, data analysis and every later system.' },
    artifacts: [{ label: same('GitHub'), href: 'https://github.com/maximilianstarp' }],
    tags: ['Python', 'Rust', 'TypeScript'],
  },
  {
    id: 'math-lk',
    title: { de: 'Mathe-Leistungskurs', en: 'Advanced mathematics (Abitur)' },
    strand: 'math',
    period: same('2023 – 2025'),
    at: 2023.6,
    status: 'past',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Mathematik als Leistungskurs, mit dem Abiturpreis der DMV.', en: 'Mathematics as an advanced course, with the German Mathematical Society award.' },
    context: { de: 'Norbert-Gymnasium Knechtsteden, Abitur 1,0.', en: 'Norbert-Gymnasium Knechtsteden, Abitur 1.0.' },
    impact: { de: 'Abiturpreis der Deutschen Mathematiker-Vereinigung.', en: 'School-leaving award of the German Mathematical Society (DMV).' },
    artifacts: [],
    tags: ['Schule'],
  },
  {
    id: 'math-thesis',
    title: { de: 'Facharbeit: SpotSystem', en: 'School thesis: SpotSystem' },
    strand: 'math',
    period: same('2023 – 2024'),
    at: 2024,
    status: 'past',
    tier: 'flagship',
    visibility: 'public',
    summary: { de: 'Kamerageführter Verfolgerscheinwerfer für unter 300 € statt rund 15.000 €. 1. Platz, Dr. Hans Riegel-Fachpreis Informatik.', en: 'Camera-guided follow spot for under €300 instead of about €15,000. 1st place, Dr. Hans Riegel Award in Computer Science.' },
    context: { de: 'Das Problem kam aus dem Technik-Team: Ein Verfolger braucht entweder eine Person am Scheinwerfer oder ein Tracking-System im fünfstelligen Bereich.', en: 'The problem came from the stage crew: a follow spot needs either a person at the fixture or a tracking system costing tens of thousands.' },
    impact: { de: 'Vektorgeometrie, LiDAR und ein verteiltes System aus Rust, Python und Electron. Facharbeit auf Deutsch und Englisch, Code öffentlich.', en: 'Vector geometry, LiDAR and a distributed Rust, Python and Electron system. Thesis in German and English, code public.' },
    artifacts: [caseSpot, gitSpot],
    tags: ['Rust', 'Python', 'LiDAR', 'DMX'],
  },
  {
    id: 'math-study',
    title: { de: 'Mathematik-Studium', en: 'Mathematics degree' },
    strand: 'math',
    period: { de: 'seit 09/2025', en: 'since 09/2025' },
    at: 2025.75,
    status: 'current',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'B.Sc. Mathematik an der Universität Bonn, parallel zur Physik.', en: 'B.Sc. mathematics at the University of Bonn, in parallel with physics.' },
    context: { de: 'Schwerpunkte, die sich abzeichnen: Numerik, Stochastik, Modellierung.', en: 'Emerging focus: numerics, stochastics, modelling.' },
    impact: { de: 'Das Werkzeug für alles andere: Systeme so beschreiben, dass man mit der Beschreibung rechnen kann.', en: 'The tool for everything else: describing systems so that you can compute with the description.' },
    artifacts: [{ label: { de: 'Grade Tracker (eigenes Tool)', en: 'Grade Tracker (own tool)' }, href: '/projects/grade-tracker' }],
    tags: ['Studium'],
  },
  {
    id: 'math-tutor',
    title: { de: 'Tutor in Mathematik', en: 'Mathematics tutor' },
    strand: 'math',
    period: { de: 'Ziel', en: 'Goal' },
    at: 2027,
    status: 'goal',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Übungsgruppen leiten und Mathematik so erklären, dass sie trägt.', en: 'Leading tutorial groups and explaining mathematics so that it sticks.' },
    context: { de: '[Welche Veranstaltung, ab wann?]', en: '[Which course, from when?]' },
    impact: { de: '[Was willst du anders machen?]', en: '[What do you want to do differently?]' },
    artifacts: [],
    tags: ['Ziel', 'Lehre'],
  },
  {
    id: 'math-book',
    title: { de: 'Buch: Mathematik & Philosophie', en: 'Book: mathematics & philosophy' },
    strand: 'math',
    period: { de: 'Idee', en: 'Idea' },
    at: 2028,
    status: 'goal',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Mit einem Freund: ein Buch darüber, was Mathematik über das Denken verrät.', en: 'With a friend: a book on what mathematics reveals about thinking.' },
    context: { de: '[Arbeitstitel, Leitfrage, Stand.]', en: '[Working title, guiding question, status.]' },
    impact: { de: '[Für wen, warum jetzt?]', en: '[For whom, and why now?]' },
    artifacts: [],
    tags: ['Ziel', 'Schreiben'],
  },

  // --- C: Wirtschaft & Empirie ----------------------------------------------
  {
    id: 'eco-norbert',
    title: same('Norbert-Akademie'),
    strand: 'economics',
    period: same('2023 – 2025'),
    at: 2023.3,
    status: 'past',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Zwei Jahre auf Universitätsniveau parallel zum Abitur: VWL, BWL, Finance und Entrepreneurship. Abschlussarbeit 1,0.', en: 'Two years of university-level study alongside school: economics, business, finance and entrepreneurship. Final paper graded 1.0.' },
    context: { de: 'Samstagsseminare der Norbert-Akademie Knechtsteden, dazu Rhetorik und Projektmanagement.', en: 'Saturday seminars at the Norbert Academy Knechtsteden, plus rhetoric and project management.' },
    impact: { de: 'Das Vokabular: Was kostet es, wer trägt es, was hätte man stattdessen tun können?', en: 'The vocabulary: what does it cost, who bears it, what else could the money have done?' },
    artifacts: [],
    tags: ['VWL', 'BWL', 'Finance'],
  },
  {
    id: 'eco-minor',
    title: { de: 'VWL im Nebenfach', en: 'Economics minor' },
    strand: 'economics',
    period: { de: 'seit 09/2025', en: 'since 09/2025' },
    at: 2025.8,
    status: 'current',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Volkswirtschaftslehre als Nebenfach in Physik und Mathematik.', en: 'Economics as the minor in both physics and mathematics.' },
    context: { de: 'Märkte, Anreize und Verteilung, formal.', en: 'Markets, incentives and distribution, formally.' },
    impact: { de: 'Die Modelle hinter dem Vokabular.', en: 'The models behind the vocabulary.' },
    artifacts: [],
    tags: ['VWL'],
  },
  {
    id: 'eco-energy',
    title: { de: 'Energie-Datenanalyse', en: 'Energy data analysis' },
    strand: 'economics',
    period: same('2026'),
    at: 2026.2,
    status: 'past',
    tier: 'flagship',
    visibility: 'public',
    summary: { de: 'Energiearmut in Deutschland über 30 Jahre: 11,4 % der Haushalte 2023, zu Marktpreisen wären es 3,6 % gewesen.', en: 'Energy poverty in Germany over 30 years: 11.4% of households in 2023, against 3.6% at market prices.' },
    context: { de: 'Eurostat-Daten, Lognormalverteilung der Einkommen, numerische Quadratur. Frage: Wie viel der Belastung ist Marktpreis, wie viel Steuern und Umlagen?', en: 'Eurostat data, a log-normal income distribution, numerical quadrature. Question: how much of the burden is market price, and how much is taxes and levies?' },
    impact: { de: 'Vorschlag einer gezielten Erstattung über die Steuererklärung; Kosten im Modell 1,67 Mrd. € (2023).', en: 'Proposed a targeted refund via the tax return; modelled cost €1.67bn (2023).' },
    artifacts: [caseEnergy, gitEnergy],
    tags: ['Python', 'SciPy', 'Eurostat'],
  },
  {
    id: 'eco-venture',
    title: { de: 'Gründung', en: 'Founding a company' },
    strand: 'economics',
    period: { de: 'Ziel', en: 'Goal' },
    at: 2027.5,
    status: 'goal',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Mit einem Freund ein eigenes Unternehmen aufbauen.', en: 'Building a company with a friend.' },
    context: { de: '[Problem, Markt, Stand.]', en: '[Problem, market, status.]' },
    impact: { de: '[Was soll es leisten?]', en: '[What should it achieve?]' },
    artifacts: [],
    tags: ['Ziel', 'Entrepreneurship'],
  },

  // --- D: Engagement & Leadership -------------------------------------------
  {
    id: 'com-origin',
    title: { de: 'Messdiener & Handball', en: 'Altar server & handball' },
    strand: 'community',
    period: { de: 'Kindheit', en: 'Childhood' },
    at: 2012.5,
    status: 'past',
    tier: 'origin',
    visibility: 'public',
    summary: { de: 'Früh Verantwortung im Team: am Altar und auf dem Spielfeld.', en: 'Early responsibility in a team: at the altar and on the court.' },
    context: { de: 'Messdiener in der Kirchengemeinde, Handball im Verein. [Zeiträume ergänzen.]', en: 'Altar server in the parish, handball at the club. [Add periods.]' },
    impact: { de: 'Pünktlich sein, einen Ablauf tragen, für andere da sein.', en: 'Being on time, carrying a routine, being there for others.' },
    artifacts: [],
    tags: ['Team'],
  },
  {
    id: 'com-tech',
    title: { de: 'Technik-Team: Leitung', en: 'Stage crew: head' },
    strand: 'community',
    period: same('2020 – 2024'),
    at: 2022,
    status: 'past',
    tier: 'flagship',
    visibility: 'public',
    summary: { de: 'Vier Jahre im Ton- und Lichtteam der Schule, zwei davon in der Leitung: rund 40 Leute, rund 2 Mio. € Technik.', en: 'Four years in the school’s sound and lighting crew, two of them as head: about 40 people, about €2m of equipment.' },
    context: { de: 'Technik bei Schul- und externen Veranstaltungen; Co-Moderation der Feier zum 30-jährigen Bestehen des Teams.', en: 'Technical production for school and external events; co-hosted the crew’s 30th anniversary.' },
    impact: { de: 'Norbert-Preis für besonderes soziales Engagement für die Schule. Aus dieser Arbeit kam das Problem, das das SpotSystem löst.', en: 'Norbert Prize for outstanding service to the school. This work produced the problem the SpotSystem solves.' },
    artifacts: [],
    tags: ['Leadership', 'Live-Betrieb'],
  },
  {
    id: 'com-tsv',
    title: { de: 'Livestream-Technik TSV', en: 'Livestream engineering, TSV' },
    strand: 'community',
    period: { de: 'seit 02/2023', en: 'since 02/2023' },
    at: 2023.1,
    status: 'current',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Livestreams der Heimspiele des TSV Bayer Dormagen in der 2. Handball-Bundesliga.', en: 'Home-game livestreams for TSV Bayer Dormagen in the 2nd Handball Bundesliga.' },
    context: { de: 'Live-Betrieb: Es gibt keinen zweiten Versuch.', en: 'Live operation: there is no second take.' },
    impact: { de: 'Verantwortung für den Stream unter Zeitdruck.', en: 'Responsible for the stream under time pressure.' },
    artifacts: [],
    tags: ['Live-Betrieb', 'Video'],
  },

  // --- E: Politik & Institutionen -------------------------------------------
  {
    id: 'pol-ju',
    title: same('Junge Union Bonn'),
    strand: 'politics',
    period: { de: 'seit 10/2025', en: 'since 10/2025' },
    at: 2025.8,
    status: 'current',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Stellvertretender Vorsitzender in Bonn-Zentral, Co-Koordinator der Denkfabrik.', en: 'Deputy chair for Bonn-Zentral, co-coordinator of the think tank.' },
    context: { de: 'Antragswesen: Die Denkfabrik arbeitet politische Anträge aus.', en: 'Motions: the think tank drafts political motions.' },
    impact: { de: 'Mitverantwortlich für Anträge; Themen mit Zahlen unterlegen.', en: 'Co-responsible for motions; backing topics with numbers.' },
    artifacts: [],
    tags: ['Antragswesen', 'Think Tank'],
  },
  {
    id: 'pol-mdb',
    title: { de: 'Praktikum im Bundestag', en: 'Internship, German Bundestag' },
    strand: 'politics',
    period: same('03 – 04/2026'),
    at: 2026.25,
    status: 'past',
    tier: 'flagship',
    visibility: 'public',
    summary: { de: 'Briefings und eigene Python-Tools zur Medienauswertung im Büro von Carl-Philipp Sassenrath MdB.', en: 'Briefings and self-built Python media-analysis tools in the office of Carl-Philipp Sassenrath MP.' },
    context: { de: 'Sprechzettel und Hintergrundvermerke für Ausschuss- und Arbeitsgruppensitzungen; Bürgerkommunikation.', en: 'Speaking notes and background memos for committee and working-group meetings; constituent correspondence.' },
    impact: { de: 'Daten und Politik auf demselben Schreibtisch: Medienauswertung systematisch statt von Hand.', en: 'Data and politics on the same desk: systematic media analysis instead of manual reading.' },
    artifacts: [],
    tags: ['Briefing', 'Python'],
  },
  {
    id: 'pol-talent',
    title: same('Talentschmiede.NRW'),
    strand: 'politics',
    period: same('2026 – 2027'),
    at: 2026.5,
    status: 'current',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Einjähriges Förderprogramm von CDU NRW und Junger Union NRW mit persönlichem Mentoring.', en: 'One-year programme of CDU NRW and Junge Union NRW with personal mentoring.' },
    context: { de: 'Strategie und Rhetorik, Soziale Marktwirtschaft, KI und Social Media.', en: 'Strategy and rhetoric, the social market economy, AI and social media.' },
    impact: { de: '[Was nimmst du konkret mit?]', en: '[What do you take away?]' },
    artifacts: [],
    tags: ['Programm'],
  },
  {
    id: 'pol-landtag',
    title: { de: 'Jugendlandtag NRW', en: 'NRW Youth Parliament' },
    strand: 'politics',
    period: same('11/2026'),
    at: 2026.85,
    status: 'past',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Vier Tage parlamentarische Arbeit im Büro von Christos Katzidis MdL.', en: 'Four days of parliamentary work in the office of Christos Katzidis MdL.' },
    context: { de: 'Fraktionsarbeit und Austausch über Parteigrenzen hinweg.', en: 'Caucus work and exchange across party lines.' },
    impact: { de: '[Ergebnis in einem Satz.]', en: '[Result in one sentence.]' },
    artifacts: [],
    tags: ['Parlament'],
  },
  {
    id: 'pol-stimmen',
    title: same('Stimmen für den Dienst'),
    strand: 'politics',
    period: same('2026'),
    at: 2026.7,
    status: 'current',
    tier: 'flagship',
    visibility: 'public',
    summary: { de: 'Website einer politischen Initiative: Konzeption, Entwicklung und Betrieb.', en: 'Website for a political initiative: design, development and operations.' },
    context: { de: 'Headless CMS, damit Ehrenamtliche Inhalte pflegen, ohne das Layout zu beschädigen; eigener Server mit Backup und Rollback.', en: 'Headless CMS so volunteers can edit without breaking the layout; own server with backups and rollback.' },
    impact: { de: 'Beta läuft; Inhalte werden eingepflegt.', en: 'Beta running; content being added.' },
    artifacts: [caseStimmen],
    tags: ['Next.js', 'Payload CMS', 'Docker'],
  },
  {
    id: 'pol-goal',
    title: { de: 'Verantwortung: Energie, Klima & Wirtschaft', en: 'Responsibility: energy, climate & economy' },
    strand: 'politics',
    period: { de: 'Ziel', en: 'Goal' },
    at: 2028,
    status: 'goal',
    tier: 'core',
    visibility: 'public',
    summary: { de: 'Weitergehende Verantwortung an der Schnittstelle von Energie, Klima und Wirtschaft.', en: 'Wider responsibility where energy, climate and the economy meet.' },
    context: { de: '[Welche Rolle, welches Gremium?]', en: '[Which role, which body?]' },
    impact: { de: '[Woran soll man den Erfolg messen?]', en: '[How should success be measured?]' },
    artifacts: [],
    tags: ['Ziel'],
  },
  {
    // Beispiel-Stub: wird nie gerendert. Keine echten Interna eintragen (Repo ist öffentlich).
    id: 'pol-private-example',
    title: { de: 'Internes Amt (Beispiel)', en: 'Internal role (example)' },
    strand: 'politics',
    period: same('—'),
    at: 2026,
    status: 'current',
    tier: 'core',
    visibility: 'private',
    summary: same('—'),
    context: same('—'),
    impact: same('—'),
    artifacts: [],
    tags: [],
  },
];

export const edges: Edge[] = [
  // Fortschritt innerhalb der Stränge
  { from: 'sci-curiosity', to: 'sci-jufo-1', type: 'progression', label: { de: 'Neugier → Experiment', en: 'Curiosity → experiment' } },
  { from: 'sci-jufo-1', to: 'sci-jufo-2', type: 'progression' },
  { from: 'sci-jufo-2', to: 'sci-siemens', type: 'progression' },
  { from: 'sci-siemens', to: 'sci-juelich', type: 'progression', label: { de: 'Industrie → Forschung', en: 'Industry → research' } },
  { from: 'sci-juelich', to: 'sci-lk', type: 'progression' },
  { from: 'sci-lk', to: 'sci-summer', type: 'progression' },
  { from: 'sci-summer', to: 'sci-study', type: 'progression' },
  { from: 'sci-study', to: 'sci-cern', type: 'progression' },

  { from: 'math-origin', to: 'math-contests', type: 'progression', label: { de: 'Mathematisch beschreiben → Wettbewerb', en: 'Describing → competing' } },
  { from: 'math-contests', to: 'math-coding', type: 'progression' },
  { from: 'math-coding', to: 'math-lk', type: 'progression' },
  { from: 'math-lk', to: 'math-thesis', type: 'progression' },
  { from: 'math-thesis', to: 'math-study', type: 'progression' },
  { from: 'math-study', to: 'math-tutor', type: 'progression' },
  { from: 'math-study', to: 'math-book', type: 'progression' },

  { from: 'eco-norbert', to: 'eco-minor', type: 'progression', label: { de: 'Vokabular → Modelle', en: 'Vocabulary → models' } },
  { from: 'eco-minor', to: 'eco-energy', type: 'progression', label: { de: 'Modelle → Anwendung', en: 'Models → application' } },
  { from: 'eco-energy', to: 'eco-venture', type: 'progression' },

  { from: 'com-origin', to: 'com-tech', type: 'progression' },
  { from: 'com-tech', to: 'com-tsv', type: 'progression', label: { de: 'Führung → Team & Live-Betrieb', en: 'Leadership → team & live operation' } },

  { from: 'pol-ju', to: 'pol-mdb', type: 'progression' },
  { from: 'pol-mdb', to: 'pol-talent', type: 'progression' },
  { from: 'pol-talent', to: 'pol-stimmen', type: 'progression' },
  { from: 'pol-stimmen', to: 'pol-landtag', type: 'progression' },
  { from: 'pol-landtag', to: 'pol-goal', type: 'progression' },

  // Kreuzungen zwischen den Strängen
  { from: 'math-coding', to: 'sci-siemens', type: 'intersection', label: { de: 'Code → Robotik', en: 'Code → robotics' } },
  { from: 'math-coding', to: 'sci-juelich', type: 'intersection', label: { de: 'Code → Simulation', en: 'Code → simulation' } },
  { from: 'com-tech', to: 'math-thesis', type: 'intersection', label: { de: 'Bühnentechnik → Facharbeit', en: 'Stage tech → thesis' } },
  { from: 'eco-norbert', to: 'eco-venture', type: 'progression', label: { de: 'Entrepreneurship → Gründung', en: 'Entrepreneurship → venture' } },
  { from: 'math-study', to: 'eco-energy', type: 'intersection', label: { de: 'Modellierung → Energie-Datenanalyse', en: 'Modelling → energy data analysis' } },
  { from: 'eco-energy', to: 'pol-ju', type: 'intersection', label: { de: 'Datenanalyse → Think Tank & Policy', en: 'Data analysis → think tank & policy' } },
  { from: 'math-coding', to: 'pol-mdb', type: 'intersection', label: { de: 'Python → Medienauswertung', en: 'Python → media analysis' } },
  { from: 'com-tsv', to: 'pol-stimmen', type: 'intersection', label: { de: 'Live-Betrieb → eigener Server', en: 'Live operation → own servers' } },
  { from: 'eco-energy', to: 'pol-goal', type: 'intersection', label: { de: 'Energie & Wirtschaft → Verantwortung', en: 'Energy & economy → responsibility' } },
];

// ---------------------------------------------------------------------------
// Öffentliche Sicht: nur das darf gerendert oder an den Browser gegeben werden.
// ---------------------------------------------------------------------------
const byId = new Map(nodes.map((n) => [n.id, n]));
for (const e of edges) {
  if (!byId.has(e.from) || !byId.has(e.to)) throw new Error(`graph.ts: Kante ${e.from} → ${e.to} verweist auf unbekannten Knoten`);
}
if (byId.size !== nodes.length) throw new Error('graph.ts: doppelte Knoten-ID');

export const publicNodes = nodes.filter((n) => n.visibility === 'public').sort((a, b) => a.at - b.at);
const publicIds = new Set(publicNodes.map((n) => n.id));
const seen = new Set<string>();
export const publicEdges = edges.filter((e) => {
  const k = `${e.from}>${e.to}`;
  if (seen.has(k)) return false;
  seen.add(k);
  return publicIds.has(e.from) && publicIds.has(e.to);
});

export const strandOf = (k: StrandKey) => strands.find((s) => s.key === k)!;
export const nodesOf = (k: StrandKey) => publicNodes.filter((n) => n.strand === k);

/** Stränge, mit denen ein Knoten über Kreuzungen verbunden ist (ohne den eigenen). */
export const crossStrands = (id: string): StrandKey[] => {
  const own = byId.get(id)!.strand;
  const out = new Set<StrandKey>();
  for (const e of publicEdges) {
    if (e.type !== 'intersection') continue;
    const other = e.from === id ? e.to : e.to === id ? e.from : null;
    if (other) {
      const s = byId.get(other)!.strand;
      if (s !== own) out.add(s);
    }
  }
  return [...out];
};
