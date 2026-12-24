// Zweisprachigkeit: Deutsch unter /, Englisch unter /en.
export type Lang = 'de' | 'en';
export type L = { de: string; en: string };
export const langs: Lang[] = ['de', 'en'];

export const t = (l: L | string, lang: Lang): string => (typeof l === 'string' ? l : l[lang]);
export const same = (s: string): L => ({ de: s, en: s });
export const since = (start: string): L => ({ de: `seit ${start}`, en: `since ${start}` });

/** Pfad in der gewünschten Sprache: href('/projects', 'en') → '/en/projects' */
export const href = (path: string, lang: Lang): string => {
  if (lang === 'de') return path;
  return path === '/' ? '/en' : `/en${path}`;
};

/** Gegenstück der aktuellen Seite in der anderen Sprache */
export const switchPath = (pathname: string, to: Lang): string => {
  const clean = pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  const base = clean === '/en' ? '/' : clean.startsWith('/en/') ? clean.slice(3) : clean;
  return href(base, to);
};

export const ui = {
  nav: {
    projects: { de: 'Projekte', en: 'Projects' },
    academics: { de: 'Wissenschaft', en: 'Academics' },
    economics: { de: 'Wirtschaft', en: 'Economics' },
    policy: { de: 'Politik', en: 'Policy' },
    ventures: { de: 'Gründung', en: 'Ventures' },
    books: { de: 'Bücher', en: 'Books' },
    cv: { de: 'CV & Kontakt', en: 'CV & Contact' },
  },
  skip: { de: 'Zum Inhalt springen', en: 'Skip to content' },
  home: { de: 'Startseite', en: 'Home' },
  langLabel: { de: 'Sprache', en: 'Language' },
  updated: { de: 'Stand', en: 'Updated' },
  email: { de: 'E-Mail', en: 'Email' },
  imprint: { de: 'Impressum', en: 'Legal notice (DE)' },
  privacy: { de: 'Datenschutz', en: 'Privacy (DE)' },
  status: {
    live: { de: 'Fertig', en: 'Shipped' },
    'in-progress': { de: 'In Arbeit', en: 'In progress' },
    archived: { de: 'Archiv', en: 'Archive' },
  },
  allProjects: { de: 'Alle Projekte', en: 'All projects' },
  readCase: { de: 'Case Study lesen', en: 'Read case study' },
  more: { de: 'Mehr', en: 'More' },
  next: { de: 'Nächstes Projekt', en: 'Next project' },
  code: { de: 'Code', en: 'Code' },
  stack: { de: 'Technik', en: 'Stack' },
  status_: { de: 'Status', en: 'Status' },
  role: { de: 'Rolle', en: 'Role' },
  links: { de: 'Links', en: 'Links' },
  blocks: {
    problem: { de: 'Ausgangslage', en: 'Problem' },
    method: { de: 'Vorgehen & Architektur', en: 'Approach & architecture' },
    tradeoffs: { de: 'Abwägungen & Grenzen', en: 'Trade-offs & limits' },
    result: { de: 'Ergebnis', en: 'Outcome' },
  },
} as const;
