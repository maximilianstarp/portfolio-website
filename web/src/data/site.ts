// Master-Datensatz: alle Fakten an einer Stelle, jeweils Deutsch und Englisch.
// Pflege: einmal pro Quartal `updated`, `now` und neue Stationen anpassen.
import type { ImageMetadata } from 'astro';
import { same, since, type L } from '../i18n';

import spotCamera from '../assets/projects/spot-camera.jpg';
import spotMovinghead from '../assets/projects/spot-movinghead.jpg';
import spotUi from '../assets/projects/spot-ui.png';
import stimmenHero from '../assets/projects/stimmen-hero.png';

export const site = {
  name: 'Maximilian Starp',
  title: { de: 'Maximilian Starp — Physik, Mathematik, Politik', en: 'Maximilian Starp — Physics, Mathematics, Policy' } as L,
  description: {
    de: 'Physik- und Mathematikstudent in Bonn, Stipendiat der Studienstiftung. Quantitative Methoden, Software und Politik.',
    en: 'Physics and mathematics student in Bonn, scholar of the German Academic Scholarship Foundation. Quantitative methods, software and policy.',
  } as L,
  location: 'Bonn',
  email: 'maximilian@starp.email',
  github: 'https://github.com/maximilianstarp',
  linkedin: 'https://www.linkedin.com/in/max-starp',
  updated: '12/2026',
};

// Backlog-Seiten: erst auf true setzen, wenn ein belastbares Kernartefakt steht.
export const flags = { ventures: false, books: false };

// Impressum (§ 5 DDG). Ladungsfähige Anschrift vor dem Livegang eintragen.
export const legal = {
  name: 'Maximilian Starp',
  address: [] as string[], // z. B. ['Straße Nr.', 'PLZ Ort']
  hoster: 'Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen',
};

// Porträt: Datei unter src/assets/portrait.jpg ablegen, dann hier importieren und eintragen:
//   import portraitImg from '../assets/portrait.jpg';  →  export const portrait = portraitImg;
export const portrait: ImageMetadata | null = null;

export type Strand = 'academics' | 'industry' | 'policy';

// ---------------------------------------------------------------------------
// Startseite
// ---------------------------------------------------------------------------

export const hero = {
  kicker: { de: 'Physik · Mathematik · VWL · Politik', en: 'Physics · Mathematics · Economics · Policy' } as L,
  headline: {
    de: 'Mich interessiert, wo quantitative Methoden auf echte Entscheidungen treffen.',
    en: 'I work where quantitative methods meet real decisions.',
  } as L,
  body: {
    de: 'Ich studiere Physik und Mathematik parallel an der Universität Bonn, mit Volkswirtschaftslehre als Nebenfach, und bin Stipendiat der Studienstiftung des deutschen Volkes. Ich baue Software, die im Betrieb läuft, rechne politische Fragen mit Daten nach und arbeite in Gremien an den Anträgen, die daraus folgen.',
    en: 'I study physics and mathematics in parallel at the University of Bonn, with economics as a minor, and I am a scholar of the German Academic Scholarship Foundation. I build software that runs in production, check political questions against data, and work on the motions that follow from it.',
  } as L,
};

// Kennzahlen unter dem Hero: nur belegbare Fakten.
export const facts: { value: L; label: L }[] = [
  { value: same('2 × B.Sc.'), label: { de: 'Physik und Mathematik parallel, Nebenfach VWL', en: 'Physics and mathematics in parallel, economics minor' } },
  { value: { de: '1,0', en: '1.0' }, label: { de: 'Abitur, mit den Abiturpreisen von DMV und DPG', en: 'Abitur, with the DMV and DPG school-leaving awards' } },
  { value: same('1.'), label: { de: 'Platz, Dr. Hans Riegel-Fachpreis Informatik 2024', en: 'Place, Dr. Hans Riegel Award in Computer Science 2024' } },
  { value: { de: '30 J.', en: '30 yrs' }, label: { de: 'Eurostat-Daten zur Energiearmut ausgewertet', en: 'of Eurostat data analysed on energy poverty' } },
];

export const now: L[] = [
  { de: 'Drittes Semester im Doppelstudium Physik & Mathematik, Universität Bonn', en: 'Third semester of the physics & mathematics double degree, University of Bonn' },
  { de: 'Website der Initiative „Stimmen für den Dienst“: Aufbau und Betrieb', en: 'Building and running the website of the initiative “Stimmen für den Dienst”' },
  { de: 'Jahrgang 2026/27 der Talentschmiede.NRW', en: 'Class of 2026/27, Talentschmiede.NRW' },
  { de: 'Co-Koordination der Denkfabrik der JU Bonn', en: 'Co-coordinating the JU Bonn think tank' },
];

// ---------------------------------------------------------------------------
// Die Fäden: je Feld eine Geschichte in Kapiteln. Die Startseite webt daraus
// den „Teppich“ (components/Weave.astro), die Feldseiten erzählen sie aus.
// `at` ist nur die Position auf der Zeitachse des Teppichs (Dezimaljahr),
// `when` die angezeigte Zeitangabe.
// ---------------------------------------------------------------------------

export type ThreadKey = 'science' | 'economy' | 'policy' | 'service';

export type Chapter = {
  at: number;
  when: L;
  short: L; // Kurzlabel für Teppich und Übersicht
  title: L;
  text: L;
  refs?: { label: L; href: string }[];
};

export type Thread = {
  key: ThreadKey;
  title: L;
  question: L;
  href: string;
  chapters: Chapter[];
};

const readSpot = { label: { de: 'Case Study: SpotSystem', en: 'Case study: SpotSystem' }, href: '/projects/spotting-system' };
const readEnergy = { label: { de: 'Case Study: Energiearmut', en: 'Case study: energy poverty' }, href: '/projects/energy-poverty' };

export const threads: Thread[] = [
  {
    key: 'science',
    title: { de: 'Wissenschaft', en: 'Science' },
    question: { de: 'Wie funktioniert das, und kann man es ausrechnen?', en: 'How does it work, and can you compute it?' },
    href: '/academics',
    chapters: [
      {
        at: 2013,
        when: { de: 'Kindheit', en: 'Childhood' },
        short: { de: 'Chemiebaukasten', en: 'Chemistry set' },
        title: { de: 'Ein Chemiebaukasten und eine Frage', en: 'A chemistry set and a question' },
        text: {
          de: 'Angefangen hat es mit einem Chemiebaukasten und einer Frage, die mich nicht losgelassen hat: Warum werden die Blätter im Herbst bunt? Der Baum baut das grüne Chlorophyll ab, darunter werden die gelben und orangen Carotinoide sichtbar, die die ganze Zeit da waren. Geblieben ist weniger die Antwort als die Erfahrung, dass man so etwas herausfinden kann.',
          en: 'It started with a chemistry set and a question I could not let go of: why do leaves turn colourful in autumn? The tree breaks down its green chlorophyll, and the yellow and orange carotenoids that were there all along become visible. What stayed with me was less the answer than the discovery that you can find these things out.',
        },
      },
      {
        // TODO: zweite Jugend-forscht-Arbeit (Titel, Jahr, Ergebnis) ergänzen.
        at: 2019.3,
        when: same('2019 – 2020'),
        short: same('Jugend forscht'),
        title: { de: 'Jugend forscht', en: 'Jugend forscht' },
        text: {
          de: 'In der Schule wurde aus Neugier Methode: eine Frage stellen, etwas bauen, messen, verbessern. Für Jugend forscht habe ich „Warm-Energy“ gebaut, ein Aufwindkraftwerk, und damit 2019 den 2. Platz im Landeswettbewerb NRW Physik erreicht. 2020 folgte die dritte Runde der International Junior Science Olympiad.',
          en: 'At school, curiosity turned into method: ask a question, build something, measure, improve. For Jugend forscht, Germany’s national science competition, I built “Warm-Energy”, a solar updraft tower, and took 2nd place in physics at the 2019 NRW state round. In 2020 came the third round of the International Junior Science Olympiad.',
        },
      },
      {
        at: 2020.4,
        when: same('2020 – 2023'),
        short: { de: 'Erster Code', en: 'First code' },
        title: { de: 'Programmieren in der Corona-Zeit', en: 'Learning to code in lockdown' },
        text: {
          de: 'Als in der Corona-Zeit die Schulen schlossen, habe ich angefangen zu programmieren. Aus dem Zeitvertreib wurde schnell ein Werkzeug: 2022 habe ich bei Siemens an Software für Industrieroboter mitgearbeitet, 2023 am Forschungszentrum Jülich die Schrödinger-Gleichung numerisch gelöst.',
          en: 'When schools closed during the pandemic, I started programming. The pastime quickly became a tool: in 2022 I worked on industrial-robot software at Siemens, and in 2023 I solved the Schrödinger equation numerically at Forschungszentrum Jülich.',
        },
      },
      {
        at: 2024,
        when: same('2023 – 2024'),
        short: { de: 'Facharbeit', en: 'Thesis' },
        title: { de: 'Die Facharbeit', en: 'The school thesis' },
        text: {
          de: 'In der Facharbeit kam alles zusammen: Physik, Software und die Bühnentechnik, die ich an der Schule geleitet habe. Das SpotSystem lässt einen Scheinwerfer automatisch dem Kamerabild folgen, mit Vektorgeometrie, LiDAR und drei vernetzten Knoten, für unter 300\u00a0€ statt rund 15.000\u00a0€. 2024 gewann die Arbeit den 1. Platz beim Dr. Hans Riegel-Fachpreis Informatik. Im selben Sommer: Quantenphysik an der Deutschen SchülerAkademie, Astronomie an der Harvard Summer School.',
          en: 'The school thesis brought everything together: physics, software and the stage crew I was running at school. The SpotSystem makes a stage light follow a camera image automatically, using vector geometry, LiDAR and three networked nodes, for under €300 against roughly €15,000. In 2024 it won 1st place at the Dr. Hans Riegel Award in Computer Science. The same summer: quantum physics at the German Pupils Academy, astronomy at the Harvard summer school.',
        },
        refs: [readSpot],
      },
      {
        at: 2025.7,
        when: { de: 'seit 2025', en: 'since 2025' },
        short: { de: 'Studium', en: 'University' },
        title: { de: 'Das Studium', en: 'University' },
        text: {
          de: 'Seit 2025 studiere ich Physik und Mathematik parallel an der Universität Bonn, seit 2026 mit der Förderung der Studienstiftung. Die Frage aus dem Herbst ist geblieben, nur die Werkzeuge sind genauer geworden: Numerik, Simulation, stochastische Modelle. Das Ziel: Master und Promotion.',
          en: 'Since 2025 I have been studying physics and mathematics in parallel at the University of Bonn, since 2026 with the support of the German Academic Scholarship Foundation. The autumn question is still there; only the tools have become sharper: numerics, simulation, stochastic models. The aim: a master’s and a PhD.',
        },
      },
    ],
  },
  {
    key: 'economy',
    title: { de: 'Wirtschaft', en: 'Economics' },
    question: { de: 'Wer bezahlt, und was bringt es?', en: 'Who pays, and what does it achieve?' },
    href: '/economics',
    chapters: [
      {
        at: 2023.3,
        when: same('2023 – 2025'),
        short: { de: 'Norbert-Akademie', en: 'Norbert Academy' },
        title: { de: 'Norbert-Akademie: das Vokabular', en: 'Norbert Academy: the vocabulary' },
        text: {
          de: 'Zwei Jahre lang samstags BWL und VWL, Rhetorik und Projektmanagement, neben der Schule. Dort habe ich gelernt, dass hinter fast jeder technischen Frage eine wirtschaftliche steht: Was kostet es, wer trägt es, was hätte man stattdessen tun können? Die Abschlussarbeit wurde mit 1,0 bewertet.',
          en: 'Two years of Saturday seminars in business, economics, rhetoric and project management, alongside school. That is where I learned that almost every technical question hides an economic one: what does it cost, who bears it, what else could the money have done? The final paper was graded 1.0.',
        },
      },
      {
        at: 2025.75,
        when: { de: 'seit 2025', en: 'since 2025' },
        short: { de: 'VWL-Nebenfach', en: 'Economics minor' },
        title: { de: 'VWL als Nebenfach: die Modelle', en: 'Economics minor: the models' },
        text: {
          de: 'Im Studium ist Volkswirtschaftslehre mein Nebenfach in beiden Studiengängen. Dort bekommen die Begriffe Formeln: Märkte, Anreize, Verteilung. Aus Physik und Mathematik ist mir die Arbeitsweise vertraut: ein System so beschreiben, dass man mit der Beschreibung rechnen kann.',
          en: 'At university, economics is my minor in both programmes. Here the concepts get equations: markets, incentives, distribution. Coming from physics and mathematics, the way of working is familiar: describe a system so that you can compute with the description.',
        },
      },
      {
        at: 2026.4,
        when: same('2026'),
        short: { de: 'Energiearmut', en: 'Energy poverty' },
        title: { de: 'Energiearmut: die Anwendung', en: 'Energy poverty: the application' },
        text: {
          de: 'In der Analyse zur Energiearmut wird aus Vokabular und Modellen eine Antwort. 30 Jahre Eurostat-Daten, eine Lognormalverteilung der Einkommen und eine klare Frage: Wie viel der Belastung ist Marktpreis, wie viel Steuern und Umlagen? 2023 waren im Modell 11,4\u00a0% der Haushalte energiearm, zu Marktpreisen wären es 3,6\u00a0% gewesen. Eine gezielte Erstattung hätte 1,67\u00a0Mrd.\u00a0€ gekostet.',
          en: 'In the energy-poverty analysis, vocabulary and models turn into an answer. Thirty years of Eurostat data, a log-normal income distribution and one clear question: how much of the burden is market price, and how much is taxes and levies? In 2023, 11.4% of households were energy-poor in the model; at market prices it would have been 3.6%. A targeted refund would have cost €1.67bn.',
        },
        refs: [readEnergy],
      },
    ],
  },
  {
    key: 'policy',
    title: { de: 'Politik', en: 'Policy' },
    question: { de: 'Wie wird aus einer guten Begründung eine Entscheidung?', en: 'How does a good argument become a decision?' },
    href: '/policy',
    chapters: [
      {
        at: 2025.8,
        when: { de: 'seit 10/2025', en: 'since 10/2025' },
        short: { de: 'JU Bonn', en: 'JU Bonn' },
        title: same('Junge Union Bonn'),
        text: {
          de: 'Mit dem Studium in Bonn begann die politische Arbeit. In der Jungen Union bin ich stellvertretender Vorsitzender im Stadtbezirk Bonn-Zentral und koordiniere die Denkfabrik mit, in der wir politische Anträge ausarbeiten.',
          en: 'Political work began with university in Bonn. In the Junge Union, the youth organisation of the CDU, I am deputy chair for the Bonn-Zentral district and co-coordinate the think tank in which we draft motions.',
        },
      },
      {
        at: 2026.25,
        when: same('03 – 04/2026'),
        short: same('Bundestag'),
        title: { de: 'Deutscher Bundestag', en: 'German Bundestag' },
        text: {
          de: 'Im Büro von Carl-Philipp Sassenrath MdB habe ich Briefings, Sprechzettel und Hintergrundvermerke für Ausschuss- und Arbeitsgruppensitzungen geschrieben und eigene Python-Tools zur Medienauswertung gebaut. Zum ersten Mal lagen Daten und Politik auf demselben Schreibtisch.',
          en: 'In the office of Carl-Philipp Sassenrath MP I wrote briefings, speaking notes and background memos for committee and working-group meetings, and built my own Python tools for media analysis. For the first time, data and politics sat on the same desk.',
        },
      },
      {
        at: 2026.6,
        when: same('2026 – 2027'),
        short: same('Talentschmiede'),
        title: same('Talentschmiede.NRW'),
        text: {
          de: 'Einjähriges Förderprogramm von CDU NRW und Junger Union NRW: Strategie und Rhetorik, Soziale Marktwirtschaft, KI und Social Media, mit persönlichem Mentoring.',
          en: 'One-year programme of CDU NRW and Junge Union NRW: strategy and rhetoric, the social market economy, AI and social media, with personal mentoring.',
        },
      },
      {
        at: 2026.85,
        when: same('11/2026'),
        short: { de: 'Jugendlandtag', en: 'Youth Parliament' },
        title: { de: 'Jugendlandtag NRW', en: 'NRW Youth Parliament' },
        text: {
          de: 'Vier Tage parlamentarische Arbeit im Landtag, im Büro von Christos Katzidis MdL: Fraktionsarbeit und Austausch über Parteigrenzen hinweg.',
          en: 'Four days of parliamentary work in the state parliament, in the office of Christos Katzidis MdL: caucus work and exchange across party lines.',
        },
      },
    ],
  },
  {
    key: 'service',
    title: { de: 'Engagement', en: 'Service' },
    question: { de: 'Wo werde ich gebraucht?', en: 'Where am I needed?' },
    href: '/policy#engagement',
    chapters: [
      {
        // TODO: Zeitraum als Messdiener (seit wann, bis heute?) prüfen.
        at: 2013,
        when: { de: 'seit Kindertagen', en: 'since childhood' },
        short: { de: 'Messdiener', en: 'Altar server' },
        title: { de: 'Messdiener', en: 'Altar server' },
        text: {
          de: 'Engagement begann bei mir nicht mit Politik, sondern in der Kirchengemeinde: Messdiener war ich, solange ich denken kann. Dort lernt man früh, pünktlich zu sein, einen Ablauf zu tragen und für Menschen da zu sein, die man sich nicht ausgesucht hat.',
          en: 'For me, service did not start with politics but in my parish: I have been an altar server for as long as I can remember. You learn early to be on time, to carry a ceremony, and to be there for people you did not choose.',
        },
      },
      {
        // TODO: Stundenzahl im Technik-Team, falls belegbar, als Zahl ergänzen.
        at: 2022,
        when: same('2022 – 2024'),
        short: { de: 'Technik-Team', en: 'Stage crew' },
        title: { de: 'Ton- und Lichttechnik', en: 'Sound and lighting crew' },
        text: {
          de: 'Im Technik-Team der Schule habe ich unzählige Stunden hinter Licht- und Tonpult verbracht, bei Schul- und externen Veranstaltungen, zuletzt als Leiter eines Teams von rund 40 Schülerinnen und Schülern. Das Problem, das später das SpotSystem gelöst hat, stammt genau von dort. Zum Abitur erhielt ich den Norbert-Preis für besonderes soziales Engagement für die Schule.',
          en: 'In the school’s stage crew I spent countless hours behind the lighting and sound desks, at school and external events, eventually leading a team of about 40 students. The problem the SpotSystem later solved came straight from there. At graduation I received the Norbert Prize for outstanding service to the school community.',
        },
        refs: [readSpot],
      },
      {
        at: 2026,
        when: { de: 'seit 2026', en: 'since 2026' },
        short: { de: 'Studienstiftung', en: 'Studienstiftung' },
        title: { de: 'Studienstiftung', en: 'German Academic Scholarship Foundation' },
        text: {
          de: 'Die Studienstiftung hat mich 2026 für akademische Leistung und zivilgesellschaftliches Engagement aufgenommen. Beides gehört für mich zusammen, und keins davon braucht ein Parteibuch.',
          en: 'The German Academic Scholarship Foundation admitted me in 2026 for academic performance and civic engagement. To me the two belong together, and neither needs a party card.',
        },
      },
    ],
  },
];

export const thread = (k: ThreadKey) => threads.find((t) => t.key === k)!;

// Kreuzungen im Teppich: Arbeiten, in denen mehrere Fäden zusammenlaufen.
export const crossings: { at: number; threads: ThreadKey[]; label: L; href: string }[] = [
  { at: 2024, threads: ['science', 'service'], label: same('SpotSystem'), href: '/projects/spotting-system' },
  { at: 2025.7, threads: ['science', 'economy'], label: { de: 'Studium', en: 'University' }, href: '/academics' },
  { at: 2026.4, threads: ['science', 'economy', 'policy'], label: { de: 'Energiearmut', en: 'Energy poverty' }, href: '/projects/energy-poverty' },
];

// ---------------------------------------------------------------------------
// Energiearmut: Modellwerte aus EnergyPoverty/src/analysis.ipynb (Deutschland).
// [Jahr, Anteil Haushalte in % mit Steuern/Abgaben, nur Marktpreise]
// 2002–2004: keine vergleichbaren Eurostat-Daten.
// ---------------------------------------------------------------------------
export const energyPoverty: [number, number, number][] = [
  [1995, 1.59, 0.48], [1996, 0.56, 0.18], [1997, 0.23, 0.06], [1998, 0.23, 0.06], [1999, 0.29, 0.05],
  [2000, 0.22, 0.02], [2001, 0.45, 0.06], [2005, 1.07, 0.14], [2006, 2.46, 0.42], [2007, 3.71, 0.41],
  [2008, 4.84, 0.65], [2009, 4.04, 0.44], [2010, 4.05, 0.34], [2011, 5.05, 0.44], [2012, 5.38, 0.46],
  [2013, 7.76, 0.65], [2014, 8.41, 0.65], [2015, 6.99, 0.49], [2016, 5.84, 0.3], [2017, 4.81, 0.18],
  [2018, 3.88, 0.13], [2019, 2.84, 0.08], [2020, 2.46, 0.09], [2021, 4.44, 0.21], [2022, 5.73, 0.88],
  [2023, 11.43, 3.64], [2024, 9.62, 2.48],
];

// ---------------------------------------------------------------------------
// Projekte (Case Studies). Reihenfolge = Reihenfolge auf der Website.
// `featured: false` → nur auf /projects, nicht auf der Startseite.
// ---------------------------------------------------------------------------

export type Figure = 'energy-chart' | 'spot-diagram';

export type Project = {
  slug: string;
  title: L;
  year: string;
  status: 'live' | 'in-progress' | 'archived';
  featured: boolean;
  role: L;
  oneLiner: L;
  stack: string[];
  links: { label: L; href: string }[];
  keyFigures?: { value: L; label: L }[];
  cover?: { src: ImageMetadata; alt: L };
  gallery?: { src: ImageMetadata; alt: L }[];
  figure?: Figure;
  problem: L;
  method: L[];
  tradeoffs: L[];
  result: L[];
  strands: Strand[];
};

export const projects: Project[] = [
  {
    slug: 'energy-poverty',
    title: { de: 'Energiearmut in der Energiewende', en: 'Energy poverty in the energy transition' },
    year: '2026',
    status: 'live',
    featured: true,
    role: { de: 'Eigenes Forschungsprojekt: Modell, Code, Paper', en: 'Independent research project: model, code, paper' },
    oneLiner: {
      de: 'Wie viel der deutschen Energiearmut ist Marktpreis, wie viel Steuern und Umlagen? Ein Modell über 30 Jahre Eurostat-Daten, und was eine gezielte Erstattung kosten würde.',
      en: 'How much of Germany’s energy poverty is market price, and how much is taxes and levies? A model over 30 years of Eurostat data, and the cost of a targeted refund.',
    },
    stack: ['Python', 'Pandas', 'SciPy', 'NumPy', 'Matplotlib', 'Jupyter', 'Eurostat'],
    links: [
      { label: { de: 'Code & Paper auf GitHub', en: 'Code & paper on GitHub' }, href: 'https://github.com/maximilianstarp/EnergyPoverty' },
      {
        label: { de: 'Artikel auf LinkedIn', en: 'Article on LinkedIn' },
        href: 'https://www.linkedin.com/pulse/huge-problem-energy-transition-germany-data-driven-look-starp-r8i9f/',
      },
    ],
    keyFigures: [
      { value: { de: '11,4\u00a0%', en: '11.4%' }, label: { de: 'der Haushalte energiearm im Modell, 2023', en: 'of households energy-poor in the model, 2023' } },
      { value: { de: '3,6\u00a0%', en: '3.6%' }, label: { de: 'wären es zu reinen Marktpreisen gewesen', en: 'at market prices, without taxes and levies' } },
      { value: { de: '1,67\u00a0Mrd.\u00a0€', en: '€1.67bn' }, label: { de: 'Kosten einer gezielten Erstattung, 2023', en: 'cost of a targeted refund, 2023' } },
    ],
    figure: 'energy-chart',
    problem: {
      de: 'Der Ausbau der Erneuerbaren gilt als technischer Erfolg. Weniger beachtet ist, wer die Finanzierung trägt. Ein Haushalt gilt als energiearm, wenn er mehr als 10\u00a0% seines Nettoäquivalenzeinkommens für Strom und Heizung ausgibt. Die Frage: Wie stark ist dieser Anteil gewachsen, und welcher Teil davon ist staatlich verursacht statt marktgetrieben?',
      en: 'The build-out of renewables is widely seen as a technical success. Less attention goes to who pays for it. A household counts as energy-poor if it spends more than 10% of its equivalised net income on electricity and heating. The question: how much has that share grown, and how much of it is caused by the state rather than the market?',
    },
    method: [
      {
        de: 'Modellhaushalt: drei Personen, 70\u00a0m², 120\u00a0kWh/m² Heizwärme und 4.000\u00a0kWh Strom pro Jahr. Kosten jeweils mit und ohne Steuern, Umlagen und Netzentgelte.',
        en: 'Model household: three people, 70 m², 120 kWh/m² of heating and 4,000 kWh of electricity per year. Costs computed both with and without taxes, levies and grid charges.',
      },
      {
        de: 'Einkommensverteilung je Jahr als Lognormalverteilung, aus Eurostat-Dezilen mit der OECD-Äquivalenzskala geschätzt. Der Anteil energiearmer Haushalte ist dann die Verteilungsfunktion an der Schwelle Kosten\u00a0÷\u00a00,10.',
        en: 'Income distribution per year fitted as a log-normal from Eurostat deciles using the OECD equivalence scale. The share of energy-poor households is the CDF evaluated at the threshold cost ÷ 0.10.',
      },
      {
        de: 'Erstattungsbedarf als Integral über die Lücke zwischen Energiekosten und 10\u00a0% des Einkommens, numerisch per Quadratur, hochgerechnet auf rund 28\u00a0Mio. Haushalte.',
        en: 'Refund need as the integral of the gap between energy cost and 10% of income, computed by numerical quadrature and scaled to roughly 28 million households.',
      },
      {
        de: 'Normalisierung über den Methodenwechsel von Eurostat 2007 hinweg, damit die Zeitreihe vergleichbar bleibt.',
        en: 'Normalisation across Eurostat’s 2007 methodology change, so the time series stays comparable.',
      },
    ],
    tradeoffs: [
      {
        de: 'Ein Modellhaushalt statt Mikrodaten: Die Aussagen gelten für Verteilungen, nicht für einzelne Haushalte. Wohnfläche, Heizart und Region streuen in der Realität stark.',
        en: 'One model household instead of microdata: the results describe distributions, not individual households. Floor space, heating type and region vary widely in reality.',
      },
      {
        de: 'Die 10-%-Schwelle ist etabliert, aber grob. Haushalte knapp darunter sind kaum besser gestellt als knapp darüber.',
        en: 'The 10% threshold is standard but coarse. Households just below it are barely better off than those just above.',
      },
      {
        de: 'Kurzfristig nahezu unelastische Nachfrage angenommen. Langfristige Anpassung wie Sanierung oder Wärmepumpe ist nicht modelliert.',
        en: 'Demand assumed nearly inelastic in the short run. Long-run adjustment such as retrofits or heat pumps is not modelled.',
      },
    ],
    result: [
      {
        de: 'Ohne Steuern und Umlagen läge die Energiearmut über fast den gesamten Zeitraum unter 1\u00a0%. 2023 waren es 11,4\u00a0% gegenüber 3,6\u00a0% zu Marktpreisen.',
        en: 'Without taxes and levies, energy poverty would have stayed below 1% for almost the entire period. In 2023 it was 11.4%, against 3.6% at market prices.',
      },
      {
        de: 'Das Median-Einkommen stieg 1995–2024 um 104,7\u00a0%, das unterste Dezil nur um 95,0\u00a0%. Der finanzielle Puffer unten wird relativ kleiner.',
        en: 'From 1995 to 2024, median income rose by 104.7%, the bottom decile by only 95.0%. The buffer at the bottom shrinks in relative terms.',
      },
      {
        de: 'Empfehlung: keine pauschale Abgabenbefreiung für einen Grundverbrauch (hohe Mitnahmeeffekte, schwächeres Preissignal), sondern eine gezielte Erstattung über die Einkommensteuererklärung. Kosten im Modell: 1,67\u00a0Mrd.\u00a0€ (2023) bzw. 1,37\u00a0Mrd.\u00a0€ (2024).',
        en: 'Recommendation: no blanket levy exemption for baseline consumption (large windfall effects, weaker price signal), but a targeted refund via the income tax return. Modelled cost: €1.67bn (2023) and €1.37bn (2024).',
      },
    ],
    strands: ['industry', 'policy', 'academics'],
  },
  {
    slug: 'spotting-system',
    title: same('SpotSystem'),
    year: '2023/24',
    status: 'live',
    featured: true,
    role: { de: 'Konzept, Hardware, Software, Facharbeit', en: 'Concept, hardware, software, thesis' },
    oneLiner: {
      de: 'Ein Verfolgerscheinwerfer, der dem Kamerabild folgt: Der Operator schwenkt eine Kamera, ein Moving Head trifft automatisch denselben Punkt. Unter 300\u00a0€ statt rund 15.000\u00a0€ für kommerzielle Systeme.',
      en: 'A follow spot that follows the camera: the operator pans a camera and a moving head automatically hits the same point. Under €300, against roughly €15,000 for commercial systems.',
    },
    stack: ['Rust', 'Python / Flask', 'NumPy', 'Electron', 'Raspberry Pi', 'LiDAR', 'sACN / DMX', 'NDI'],
    links: [{ label: { de: 'Code & Facharbeit auf GitHub', en: 'Code & thesis on GitHub' }, href: 'https://github.com/maximilianstarp/SpottingSystem' }],
    keyFigures: [
      { value: { de: '<\u00a0300\u00a0€', en: '< €300' }, label: { de: 'Materialkosten, statt ca. 15.000\u00a0€', en: 'in parts, against approx. €15,000' } },
      { value: same('±2\u00a0cm'), label: { de: 'Messgenauigkeit des LiDAR bis 40\u00a0m', en: 'LiDAR accuracy up to 40 m' } },
      { value: same('3'), label: { de: 'Knoten: Sensor, Rechnung, Bedienung', en: 'nodes: sensor, compute, console' } },
    ],
    cover: {
      src: spotCamera,
      alt: {
        de: 'Umgebauter Moving Head von oben: im Inneren Kameramodul und LiDAR-Sensor',
        en: 'Converted moving head from above: camera module and LiDAR sensor inside',
      },
    },
    gallery: [
      { src: spotMovinghead, alt: { de: 'Der umgebaute Moving Head als Kameraträger', en: 'The converted moving head used as camera mount' } },
      { src: spotUi, alt: { de: 'Weboberfläche: Show- und DMX-Einstellungen', en: 'Web interface: show and DMX settings' } },
    ],
    figure: 'spot-diagram',
    problem: {
      de: 'Ein Verfolger braucht entweder eine Person direkt am Scheinwerfer oder ein Tracking-System im fünfstelligen Bereich. Für Schulbühnen und kleine Veranstaltungen ist beides unrealistisch. Gesucht war ein System, bei dem ein Operator nur ein Kamerabild steuert.',
      en: 'A follow spot needs either a person at the fixture or a tracking system costing tens of thousands. Neither is realistic for school stages and small events. The goal was a system where the operator only steers a camera image.',
    },
    method: [
      {
        de: 'Kamera und LiDAR sitzen in einem ausgebauten, defekten Moving Head und werden per Gamepad geschwenkt. Aus Pan, Tilt und Distanz ergibt sich der Zielpunkt im Raum.',
        en: 'Camera and LiDAR sit inside a gutted, broken moving head and are panned with a gamepad. Pan, tilt and distance give the target point in space.',
      },
      {
        de: 'Vektorgeometrie: Mit der Kamera im Ursprung ist b₃\u00a0=\u00a0‖b‖·sin\u00a0γ und b₂\u00a0=\u00a0‖b‖·sin\u00a0φ·cos\u00a0γ. Aus dem Richtungsvektor u\u00a0=\u00a0B\u00a0−\u00a0M zum Scheinwerfer folgen dessen Pan und Tilt, umgerechnet in DMX-Werte mit Feinauflösung.',
        en: 'Vector geometry: with the camera at the origin, b₃ = ‖b‖·sin γ and b₂ = ‖b‖·sin φ·cos γ. The direction vector u = B − M to the fixture gives its pan and tilt, converted to fine-resolution DMX values.',
      },
      {
        de: 'Drei Knoten mit klaren Aufgaben: Raspberry Pi mit Rust-Treiber für den LiDAR und NDI-Videostream, Flask-Server für Rechnung und sACN-Ausgabe, Electron-App als Bedienoberfläche.',
        en: 'Three nodes with clear jobs: a Raspberry Pi with a Rust LiDAR driver and NDI video stream, a Flask server for the maths and sACN output, and an Electron app as the operator console.',
      },
    ],
    tradeoffs: [
      {
        de: 'Ein einzelner Distanzpunkt statt Stereo-Vision: günstig und robust, aber blind für das, was direkt neben dem Messpunkt passiert.',
        en: 'A single distance point instead of stereo vision: cheap and robust, but blind to what happens right next to the measured point.',
      },
      {
        de: 'Rust für den Sensorknoten wegen Latenz und Speichersicherheit, Python für die Rechnung wegen Entwicklungstempo. Der Preis sind zwei Toolchains.',
        en: 'Rust on the sensor node for latency and memory safety, Python for the maths for development speed. The cost is two toolchains.',
      },
      {
        de: 'Die Positionen von Kamera und Scheinwerfer werden vor jeder Show von Hand eingemessen. Eine automatische Kalibrierung wäre der nächste Schritt.',
        en: 'Camera and fixture positions are measured by hand before each show. Automatic calibration would be the next step.',
      },
    ],
    result: [
      {
        de: '1. Platz beim Dr. Hans Riegel-Fachpreis Informatik 2024 für die Facharbeit „Implementierung einer Software zur kamerageführten Steuerung eines Movingheads“.',
        en: '1st place, Dr. Hans Riegel Award in Computer Science 2024, for the thesis on software for camera-guided control of a moving head.',
      },
      { de: 'Facharbeit auf Deutsch und Englisch, Code mit CI öffentlich auf GitHub.', en: 'Thesis in German and English; code with CI public on GitHub.' },
    ],
    strands: ['industry', 'academics'],
  },
  {
    slug: 'stimmen-fuer-den-dienst',
    title: same('Stimmen für den Dienst'),
    year: '2026',
    status: 'in-progress',
    featured: true,
    role: { de: 'Konzeption, Entwicklung, Betrieb', en: 'Design, development, operations' },
    oneLiner: {
      de: 'Website einer politischen Initiative mit parlamentarischer Forderung, Podcast, Downloads und Spenden. Die Redaktion pflegt alles selbst, ohne das Layout beschädigen zu können.',
      en: 'Website for a political initiative with a parliamentary demand, podcast, downloads and donations. Editors maintain everything themselves without being able to break the layout.',
    },
    stack: ['Next.js 16', 'React 19', 'Payload CMS 3', 'PostgreSQL 17', 'Tailwind 4', 'Docker', 'nginx'],
    links: [{ label: { de: 'Vorschau (Beta)', en: 'Preview (beta)' }, href: 'https://stimmen-fuer-den-dienst.max-starp.de' }],
    cover: {
      src: stimmenHero,
      alt: { de: 'Startseite von „Stimmen für den Dienst“ mit dem Reichstagsgebäude im Hintergrund', en: 'Homepage of “Stimmen für den Dienst” with the Reichstag building in the background' },
    },
    problem: {
      de: 'Die Initiative braucht eine Website, die Forderung, Initiatoren, Podcast und Spendenmöglichkeit glaubwürdig präsentiert. Die Inhalte pflegen Ehrenamtliche ohne Technikhintergrund, und der Datenschutz muss auch bei eingebetteten Podcast-Playern von Drittanbietern stimmen.',
      en: 'The initiative needs a website that presents its demand, initiators, podcast and donation option credibly. Content is maintained by volunteers without a technical background, and privacy has to hold up with embedded third-party podcast players.',
    },
    method: [
      {
        de: 'Headless CMS (Payload) in derselben Next.js-App: Die Redaktion pflegt Inhalte, Seiten, Podcastfolgen und Downloads unter /admin, die Gestaltung bleibt im Code.',
        en: 'Headless CMS (Payload) inside the same Next.js app: editors manage content, pages, podcast episodes and downloads under /admin, while design stays in code.',
      },
      {
        de: 'Rollen für Administration und Redaktion; Bilder werden beim Upload automatisch verkleinert und bekommen ein Feld für den Bildnachweis.',
        en: 'Roles for administrators and editors; images are resized on upload and carry a credit field.',
      },
      {
        de: 'Eigener Server: Docker, nginx mit TLS, Update alle drei Minuten mit Backup vor jedem Deploy, Health-Check und automatischem Rollback.',
        en: 'Own server: Docker, nginx with TLS, updates every three minutes with a backup before each deploy, a health check and automatic rollback.',
      },
    ],
    tradeoffs: [
      {
        de: 'Gefordert war ursprünglich WordPress mit Elementor. Ein Headless CMS kostet mehr Aufwand am Anfang, verhindert aber, dass Bearbeitungen das Layout zerstören, und es gibt keine Plugins zu pflegen.',
        en: 'The brief originally asked for WordPress with Elementor. A headless CMS takes more upfront work, but editing cannot break the layout and there are no plugins to maintain.',
      },
      {
        de: 'Externe Podcast-Player laden erst nach Einwilligung. Datenschutzfreundlich, kostet aber einen Klick.',
        en: 'External podcast players load only after consent. Good for privacy, at the cost of one click.',
      },
    ],
    result: [{ de: 'Die Beta läuft; die Inhalte der Initiative werden gerade eingepflegt.', en: 'The beta is running; the initiative’s content is being added.' }],
    strands: ['industry', 'policy'],
  },
  {
    slug: 'grade-tracker',
    title: same('Grade Tracker'),
    year: '2025/26',
    status: 'live',
    featured: false,
    role: { de: 'Eigenes Projekt', en: 'Personal project' },
    oneLiner: {
      de: 'Notenverwaltung für Doppel- und Mehrfachstudium: Module, die in mehreren Studiengängen zählen, Kombimodule und Klausurzulassung über Übungsserien.',
      en: 'Grade management for double and multiple degrees: modules counting in several programmes, combined modules, and exam admission via weekly problem sets.',
    },
    stack: ['Python', 'Flask', 'PostgreSQL', 'Next.js', 'TypeScript', 'Docker Compose'],
    links: [{ label: { de: 'Code auf GitHub', en: 'Code on GitHub' }, href: 'https://github.com/maximilianstarp/GradeTracker' }],
    problem: {
      de: 'Im Doppelstudium zählt ein Modul in zwei Studiengängen unterschiedlich, manche werden zu Kombimodulen zusammengefasst, und die Klausurzulassung hängt an Mindestpunkten in mehreren Übungsserien. Eine Tabelle muss man dafür jedes Semester neu bauen.',
      en: 'In a double degree, one module counts differently in two programmes, some are merged into combined modules, and exam admission depends on minimum scores across several problem-set series. A spreadsheet has to be rebuilt every semester.',
    },
    method: [
      {
        de: 'Relationales Datenmodell: Modul ↔ Studiengang als n:m-Beziehung, Kombimodule, bis zu drei Prüfungsversuche, ECTS-gewichteter Schnitt pro Studiengang.',
        en: 'Relational model: module ↔ programme as many-to-many, combined modules, up to three exam attempts, ECTS-weighted average per programme.',
      },
      {
        de: 'Mehrbenutzerbetrieb mit E-Mail-Verifikation, Passwort-Reset und Rate-Limiting; Container ohne root, Fail-fast-Konfiguration in Produktion.',
        en: 'Multi-user with email verification, password reset and rate limiting; non-root containers and fail-fast configuration in production.',
      },
    ],
    tradeoffs: [
      { de: 'Self-Hosting für Datenhoheit; dafür liegen Backups und Updates in eigener Verantwortung.', en: 'Self-hosted for data ownership; backups and updates are my responsibility.' },
    ],
    result: [{ de: 'Im Beta-Betrieb, mit Tests und dokumentiertem Backup-Konzept.', en: 'Running in beta, with tests and a documented backup plan.' }],
    strands: ['industry'],
  },
  {
    slug: 'planer-pro',
    title: same('PlannerPro'),
    year: '2025',
    status: 'live',
    featured: false,
    role: { de: 'Eigenes Projekt', en: 'Personal project' },
    oneLiner: {
      de: 'Stundenplan-Optimierer: erzeugt jede gültige Kombination aus Vorlesungen und Übungsgruppen und sortiert nach Lücken und Konflikten.',
      en: 'Timetable optimiser: generates every valid combination of lectures and tutorial groups and ranks them by gaps and clashes.',
    },
    stack: ['Python', 'Flask', 'Next.js', 'TypeScript', 'Docker'],
    links: [{ label: { de: 'Code auf GitHub', en: 'Code on GitHub' }, href: 'https://github.com/maximilianstarp/PlanerPro' }],
    problem: {
      de: 'Fünf Module mit je drei Übungsgruppen ergeben 3⁵\u00a0=\u00a0243 mögliche Stundenpläne. Von Hand findet man darin selten den mit den wenigsten Freistunden.',
      en: 'Five modules with three tutorial groups each give 3⁵ = 243 possible timetables. By hand, you rarely find the one with the fewest gaps.',
    },
    method: [
      {
        de: 'Vollständige Enumeration statt Heuristik: bei Semestergröße exakt und schnell genug. Bewertungsfunktion für Konflikte und Freistunden.',
        en: 'Full enumeration instead of heuristics: exact and fast enough at semester scale. A scoring function for clashes and gaps.',
      },
    ],
    tradeoffs: [
      { de: 'Die Suche wächst exponentiell; für ganze Fakultäten bräuchte es einen Constraint-Solver.', en: 'The search grows exponentially; whole faculties would need a constraint solver.' },
    ],
    result: [{ de: 'Web-App mit Rangliste und markierten Konflikten, MIT-Lizenz.', en: 'Web app with ranking and highlighted clashes, MIT licence.' }],
    strands: ['industry'],
  },
];

// ---------------------------------------------------------------------------
// Stationen
// ---------------------------------------------------------------------------

export type Entry = { period: L; title: L; org?: L; points?: L[]; strands: Strand[] };

export const education: Entry[] = [
  {
    period: since('09/2025'),
    title: { de: 'Doppelstudium B.Sc. Physik & B.Sc. Mathematik', en: 'Double degree, B.Sc. Physics & B.Sc. Mathematics' },
    org: { de: 'Rheinische Friedrich-Wilhelms-Universität Bonn', en: 'University of Bonn' },
    points: [{ de: 'Nebenfach in beiden Studiengängen: Volkswirtschaftslehre', en: 'Minor in both programmes: economics' }],
    strands: ['academics', 'industry', 'policy'],
  },
  {
    period: same('2017 – 2025'),
    title: { de: 'Abitur, Note 1,0', en: 'Abitur, grade 1.0' },
    org: same('Norbert-Gymnasium Knechtsteden'),
    points: [
      {
        de: 'Abitur- und Buchpreise der Deutschen Mathematiker-Vereinigung und der Deutschen Physikalischen Gesellschaft',
        en: 'School-leaving awards of the German Mathematical Society (DMV) and the German Physical Society (DPG)',
      },
      { de: 'Norbert-Preis für besonderes soziales Engagement für die Schule', en: 'Norbert Prize for outstanding service to the school community' },
    ],
    strands: ['academics', 'industry', 'policy'],
  },
];

export const scholarships: Entry[] = [
  {
    period: since('01/2026'),
    title: { de: 'Studienstiftung des deutschen Volkes', en: 'German Academic Scholarship Foundation' },
    points: [
      {
        de: 'Aufnahme für akademische Leistungen und zivilgesellschaftliches Engagement; ideelle und finanzielle Förderung',
        en: 'Admitted for academic performance and civic engagement; intellectual and financial support',
      },
      { de: 'Sprachförderung: Academic English in Dublin (09/2026)', en: 'Language programme: Academic English in Dublin (09/2026)' },
    ],
    strands: ['academics', 'industry', 'policy'],
  },
  {
    period: since('09/2024'),
    title: { de: 'Dr. Hans-Riegel-Stiftung', en: 'Dr. Hans Riegel Foundation' },
    points: [{ de: 'Programm „MINT-Tank“ mit Fachseminaren und Netzwerk aus Wissenschaft und Wirtschaft', en: '“MINT-Tank” programme with seminars and a network across science and industry' }],
    strands: ['academics', 'industry'],
  },
];

export const research: Entry[] = [
  {
    period: same('06/2023'),
    title: { de: 'Forschungspraktikum', en: 'Research internship' },
    org: { de: 'Forschungszentrum Jülich, Institut für Theoretische Physik', en: 'Forschungszentrum Jülich, Institute for Theoretical Physics' },
    points: [{ de: 'Simulationen in Python zur numerischen Lösung der Schrödinger-Gleichung', en: 'Python simulations solving the Schrödinger equation numerically' }],
    strands: ['academics', 'industry'],
  },
  {
    period: same('08/2024'),
    title: { de: 'Deutsche SchülerAkademie', en: 'German Pupils Academy (DSA)' },
    org: same('Bildung & Begabung'),
    points: [{ de: 'Kurs Quantenphysik', en: 'Course in quantum physics' }],
    strands: ['academics'],
  },
  {
    period: same('07/2024'),
    title: same('Harvard Pre-College Summer School'),
    points: [{ de: 'Astronomie, abgeschlossen mit „All Requirements Met“', en: 'Astronomy, completed with “All Requirements Met”' }],
    strands: ['academics'],
  },
  {
    period: same('2023 – 2025'),
    title: same('Norbert-Akademie Knechtsteden'),
    points: [
      {
        de: 'Zwei Jahre BWL und VWL, Rhetorik und Projektmanagement in Samstagsseminaren; Abschlussarbeit mit 1,0',
        en: 'Two years of business, economics, rhetoric and project management in Saturday seminars; final paper graded 1.0',
      },
    ],
    strands: ['academics', 'industry'],
  },
  { period: same('07/2023'), title: same('Salem International Summer School'), strands: ['academics'] },
];

export const upcomingAcademic: L[] = [];

export const work: Entry[] = [
  {
    period: same('03 – 04/2026'),
    title: { de: 'Praktikum im Deutschen Bundestag', en: 'Internship, German Bundestag' },
    org: { de: 'Büro Carl-Philipp Sassenrath MdB', en: 'Office of Carl-Philipp Sassenrath MP' },
    points: [
      { de: 'Briefings, Sprechzettel und Hintergrundvermerke für Ausschuss- und Arbeitsgruppensitzungen', en: 'Briefings, speaking notes and background memos for committee and working-group meetings' },
      { de: 'Python-Tools zur Medienauswertung', en: 'Python tools for media analysis' },
    ],
    strands: ['policy', 'industry'],
  },
  {
    period: since('02/2023'),
    title: { de: 'Technik Livestream', en: 'Livestream engineering' },
    org: { de: 'TSV Bayer Dormagen, 2. Handball-Bundesliga', en: 'TSV Bayer Dormagen, 2nd Handball Bundesliga' },
    points: [{ de: 'Technische Betreuung der Livestreams bei Heimspielen', en: 'Technical operation of home-game livestreams' }],
    strands: ['industry'],
  },
  {
    period: same('2022 – 2024'),
    title: { de: 'Leitung Ton- und Lichttechnik', en: 'Head of sound & lighting crew' },
    org: same('Norbert-Gymnasium Knechtsteden'),
    points: [
      { de: 'Verantwortung für die Technik bei Schul- und externen Veranstaltungen, Führung von rund 40 Schülerinnen und Schülern', en: 'Responsible for technical production at school and external events, leading a crew of about 40 students' },
      { de: 'Co-Moderation der Feier zum 30-jährigen Bestehen des Teams', en: 'Co-hosted the crew’s 30th anniversary event' },
    ],
    strands: ['industry'],
  },
  {
    period: same('07/2022'),
    title: { de: 'Praktikum', en: 'Internship' },
    org: same('Siemens AG'),
    points: [{ de: 'Softwareentwicklung und Industrierobotik', en: 'Software development and industrial robotics' }],
    strands: ['industry'],
  },
];

export const policy: Entry[] = [
  {
    period: same('03 – 04/2026'),
    title: { de: 'Deutscher Bundestag', en: 'German Bundestag' },
    org: { de: 'Büro Carl-Philipp Sassenrath MdB', en: 'Office of Carl-Philipp Sassenrath MP' },
    points: [
      { de: 'Briefings, Sprechzettel und Hintergrundvermerke für Ausschuss- und Arbeitsgruppensitzungen', en: 'Briefings, speaking notes and background memos for committee and working-group meetings' },
      { de: 'Eigene Python-Tools zur systematischen Medienauswertung', en: 'Built Python tools for systematic media analysis' },
      { de: 'Bürgerkommunikation; Organisation und Nachbereitung parlamentarischer Termine', en: 'Constituent correspondence; preparing and following up parliamentary events' },
    ],
    strands: ['policy'],
  },
  {
    period: same('11/2026'),
    title: { de: 'Jugendlandtag NRW', en: 'NRW Youth Parliament' },
    org: { de: 'Im Abgeordnetenbüro von Christos Katzidis MdL', en: 'In the office of Christos Katzidis MdL' },
    points: [
      { de: 'Vier Tage parlamentarische Arbeit im Landtag: Fraktionsarbeit und Austausch über Parteigrenzen hinweg', en: 'Four days of parliamentary work in the state parliament: caucus work and cross-party exchange' },
    ],
    strands: ['policy'],
  },
  {
    period: since('10/2025'),
    title: same('Junge Union Bonn'),
    points: [
      { de: 'Stellvertretender Vorsitzender im Stadtbezirk Bonn-Zentral', en: 'Deputy chair, Bonn-Zentral district' },
      { de: 'Co-Koordinator der Denkfabrik, mitverantwortlich für politische Anträge', en: 'Co-coordinator of the think tank, co-responsible for drafting motions' },
    ],
    strands: ['policy'],
  },
  {
    period: same('2026 – 2027'),
    title: same('Talentschmiede.NRW'),
    org: same('CDU NRW & Junge Union NRW'),
    points: [
      {
        de: 'Einjähriges Förderprogramm: Strategie und Rhetorik, Soziale Marktwirtschaft, KI und Social Media, mit persönlichem Mentoring',
        en: 'One-year programme: strategy and rhetoric, social market economy, AI and social media, with personal mentoring',
      },
    ],
    strands: ['policy'],
  },
];

export const policyTopics: { title: L; text: L }[] = [
  {
    title: { de: 'Energie und Verteilung', en: 'Energy and distribution' },
    text: {
      de: 'Wer die Energiewende bezahlt und wie man Härten gezielt abfedert, ohne das Preissignal abzuschaffen.',
      en: 'Who pays for the energy transition, and how to cushion hardship precisely without removing the price signal.',
    },
  },
  {
    title: { de: 'Soziale Marktwirtschaft und Haushalt', en: 'Social market economy and public finance' },
    text: {
      de: 'Zielgenauigkeit statt Gießkanne: Instrumente danach bewerten, was sie pro Euro bewirken.',
      en: 'Targeted rather than blanket measures: judge instruments by what they achieve per euro.',
    },
  },
  {
    title: { de: 'Daten in der politischen Arbeit', en: 'Data in political work' },
    text: { de: 'Medienauswertung und Analysen, die Briefings präziser und schneller machen.', en: 'Media monitoring and analysis that make briefings more precise and faster.' },
  },
  {
    title: { de: 'Wissenschafts- und Forschungspolitik', en: 'Science and research policy' },
    text: { de: 'Wie wissenschaftliches Wissen in Entscheidungen gelangt, und wo es dort fehlt.', en: 'How scientific knowledge reaches decisions, and where it is missing.' },
  },
];

export const awards: Entry[] = [
  {
    period: same('2024'),
    title: { de: '1. Platz, Dr. Hans Riegel-Fachpreis Informatik', en: '1st place, Dr. Hans Riegel Award in Computer Science' },
    points: [{ de: 'Facharbeit zur kamerageführten Steuerung eines Moving Heads', en: 'Thesis on camera-guided control of a moving head' }],
    strands: ['academics', 'industry'],
  },
  { period: same('2020'), title: { de: 'International Junior Science Olympiad, 3. Runde', en: 'International Junior Science Olympiad, 3rd round' }, strands: ['academics'] },
  {
    period: same('2019'),
    title: { de: '2. Platz, Jugend forscht Landeswettbewerb NRW (Physik)', en: '2nd place, Jugend forscht NRW state competition (physics)' },
    points: [{ de: 'Bau eines Aufwindkraftwerks', en: 'Building a solar updraft tower' }],
    strands: ['academics'],
  },
];

export const skills: { label: L; items: L[] }[] = [
  {
    label: { de: 'Programmierung', en: 'Programming' },
    items: [same('Python: NumPy, SciPy, Pandas, Matplotlib'), same('TypeScript, React, Next.js'), { de: 'Rust, C/C++ (Mikrocontroller)', en: 'Rust, C/C++ (microcontrollers)' }, same('LaTeX')],
  },
  {
    label: { de: 'Systeme', en: 'Systems' },
    items: [same('Flask, Payload CMS'), same('PostgreSQL'), same('Docker, nginx, Linux'), same('Git, GitHub Actions')],
  },
  {
    label: { de: 'Sprachen', en: 'Languages' },
    items: [
      { de: 'Deutsch, Muttersprache', en: 'German, native' },
      { de: 'Englisch: Cambridge C1 Advanced, IELTS Academic 7.5', en: 'English: Cambridge C1 Advanced, IELTS Academic 7.5' },
    ],
  },
];

// CV-Varianten. `file` erst eintragen, wenn das PDF unter public/cv/ liegt.
export const cvVariants: { strand: Strand; title: L; focus: L; file?: string }[] = [
  {
    strand: 'academics',
    title: { de: 'Wissenschaft & Forschung', en: 'Academics & research' },
    focus: { de: 'Stipendien, Forschungspraktika, Summer Schools', en: 'Scholarships, research internships, summer schools' },
  },
  {
    strand: 'industry',
    title: { de: 'Industrie, Quant & Tech', en: 'Industry, quant & tech' },
    focus: { de: 'Praktika und Werkstudentenstellen mit Daten- oder Systembezug', en: 'Internships and working-student roles in data and systems' },
  },
  {
    strand: 'policy',
    title: { de: 'Politik & Public Affairs', en: 'Policy & public affairs' },
    focus: { de: 'Abgeordnetenbüros, Verbände, Stiftungen, Thinktanks', en: 'Parliamentary offices, associations, foundations, think tanks' },
  },
];
