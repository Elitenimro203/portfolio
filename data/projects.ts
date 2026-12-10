import type { Locale } from '@/lib/i18n';

export type ProjectLink = { label: string; href: string };
export type ProjectShot = { src: string; alt: string };
export type ProjectMetric = { value: string; label: string };

/** Textes traduisibles d'un projet. */
type ProjectText = {
  category: string;
  status: string;
  description: string;
  /** Contexte factuel : d'où vient le projet, pour qui, dans quel cadre. */
  context: string;
  /** Ton rôle précis, écrit par toi. `null` tant que non rédigé. */
  role: string | null;
  /** Ce que le projet t'a appris (un concept, une erreur, une décision). */
  learned: string[];
  /** Résultats mesurables (précision d'un modèle, volume de données, utilisateurs…). Jamais inventés. */
  metrics: ProjectMetric[];
};

export type Project = {
  slug: string;
  name: string;
  number: string;
  year?: string;
  stack: string[];
  /** Illustration animée affichée sur l'accueil et la page projet. */
  visual: 'leaf' | 'river' | 'tree' | 'ticket' | 'grid';
  links: ProjectLink[];
  /** Dépôt privé : affiche une mention à la place d'un lien GitHub. */
  privateRepo?: boolean;
  /** Captures dans `public/images/projets/<slug>/`. */
  screenshots: ProjectShot[];
  fr: ProjectText;
  en: ProjectText;
};

// Les descriptions restent volontairement factuelles. `role`, `learned`, `metrics` et `screenshots`
// doivent être renseignés par l'auteur : rien ici n'est inventé pour lui.
export const projects: Project[] = [
  {
    slug: 'greengrow',
    name: 'GreenGrow',
    number: '01',
    year: '2026',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'Gemini', 'ESP32', 'MQTT'],
    visual: 'leaf',
    links: [{ label: 'Code sur GitHub', href: 'https://github.com/Elitenimro203/greengrow' }],
    screenshots: [
      { src: '/images/projets/greengrow/dashboard.webp', alt: 'Tableau de bord GreenGrow (version IoT en cours), avec des données de capteurs simulées' },
      { src: '/images/projets/greengrow/dashboard-sombre.webp', alt: 'Tableau de bord GreenGrow en thème sombre, avec des données simulées' },
    ],
    fr: {
      category: 'Agriculture · Vision par ordinateur',
      status: 'Prototype',
      description: 'Plateforme d’agriculture urbaine : diagnostic des maladies des plantes par IA à partir d’une photo, suivi de capteurs et estimation du coût des traitements.',
      context: 'Projet de startup et de fin d’études, réalisé de juin à juillet 2026 et présenté à l’Orange Summer Challenge, à l’Orange Digital Center. L’application web propose un tableau de bord de capteurs, un diagnostic des maladies à partir d’une photo (avec bascule automatique entre deux fournisseurs d’IA) et une estimation du coût des traitements en FCFA. Depuis novembre 2026, je reconstruis le système physique : firmware ESP32, capteurs reliés en MQTT sur TLS, API FastAPI et tableau de bord web. Le module de détection embarqué (MobileNetV3) est la prochaine étape.',
      role: null, learned: [], metrics: [],
    },
    en: {
      category: 'Agriculture · Computer vision',
      status: 'Prototype',
      description: 'Urban farming platform: AI plant-disease diagnosis from a single photo, sensor monitoring and treatment cost estimates.',
      context: 'A startup and final-year project built in June–July 2026 and pitched at the Orange Summer Challenge (Orange Digital Center). The web app offers a sensor dashboard, disease diagnosis from a photo (with automatic failover between two AI providers) and treatment cost estimates in CFA francs. Since November 2026 I have been rebuilding the physical system: ESP32 firmware, sensors over MQTT/TLS, a FastAPI backend and a web dashboard. On-device disease detection (MobileNetV3) is the next step.',
      role: null, learned: [], metrics: [],
    },
  },
  {
    slug: 'vigie-des-eaux',
    name: 'Vigie des Eaux',
    number: '02',
    year: '2026',
    stack: ['React', 'Laravel', 'PostgreSQL', 'PostGIS'],
    visual: 'river',
    links: [],
    privateRepo: true,
    screenshots: [],
    fr: {
      category: 'Environnement · Données géospatiales',
      status: 'Hackathon SIREXE',
      description: 'Plateforme de surveillance et de suivi des impacts hydriques liés aux activités minières.',
      context: 'Réalisé en équipe de cinq pour le SIREXE Hackathon 2026 (thème Mines, Pétrole et Énergie). La plateforme relie les points d’eau, les signalements citoyens, les preuves, les activités minières et l’historique des interventions pour détecter, mesurer et suivre les anomalies environnementales.',
      role: null, learned: [], metrics: [],
    },
    en: {
      category: 'Environment · Geospatial data',
      status: 'SIREXE Hackathon',
      description: 'A platform to monitor and track the impact of mining activity on rivers and water points.',
      context: 'Built by a team of five for the 2026 SIREXE Hackathon (Mining, Oil & Energy track). The platform links water points, citizen reports, evidence, mining sites and intervention history to detect, measure and follow up on environmental anomalies.',
      role: null, learned: [], metrics: [],
    },
  },
  {
    slug: 'yiri',
    name: 'Yiri / Wakati',
    number: '03',
    year: '2026',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    visual: 'tree',
    links: [{ label: 'Code sur GitHub', href: 'https://github.com/Elitenimro203/Yiri' }],
    screenshots: [],
    fr: {
      category: 'Produit · Habitudes',
      status: 'En développement',
      description: 'Application de suivi personnel pour organiser ses objectifs et ses habitudes au quotidien.',
      context: 'Application web progressive de développement personnel, déployée en ligne. Chaque saison reçoit son propre arbre, généré à partir d’une graine : il ne compte rien, ne grandit pas et ne se mérite pas, pour que le suivi reste un repère et pas une compétition. Le nom vient du dioula et du bambara, où « yiri » signifie à la fois l’arbre et l’esprit.',
      role: null, learned: [], metrics: [],
    },
    en: {
      category: 'Product · Habits',
      status: 'In development',
      description: 'A personal tracking app to organise goals and daily habits.',
      context: 'A progressive web app for personal growth, live online. Each season gets its own tree, generated from a seed: it counts nothing, never grows and is never earned, so tracking stays a guide rather than a competition. The name comes from Dioula and Bambara, where “yiri” means both the tree and the mind.',
      role: null, learned: [], metrics: [],
    },
  },
  {
    slug: 'gestion-de-pressing',
    name: 'Gestion de pressing',
    number: '04',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL'],
    visual: 'ticket',
    links: [],
    screenshots: [],
    fr: {
      category: 'Gestion · Traçabilité',
      status: 'En développement',
      description: 'Application de suivi des dépôts, retraits et paiements afin de renforcer la traçabilité des opérations.',
      context: 'Logiciel conçu pour un pressing familial réel, à partir d’un entretien avec la gérante. Projet d’apprentissage de FastAPI et de la modélisation Merise : les tables sont créées dans PostgreSQL et les prestations disposent d’un CRUD complet, testé via Swagger.',
      role: null, learned: [], metrics: [],
    },
    en: {
      category: 'Operations · Traceability',
      status: 'In development',
      description: 'An app tracking drop-offs, pick-ups and payments to make a dry cleaner’s operations traceable.',
      context: 'Software designed for a real family-run dry cleaner, starting from an interview with the manager. A learning project for FastAPI and Merise data modelling: tables live in PostgreSQL and services have a full CRUD, tested through Swagger.',
      role: null, learned: [], metrics: [],
    },
  },
  {
    slug: 'gestpresence',
    name: 'GestPresence',
    number: '05',
    year: '2026',
    stack: ['PHP', 'MariaDB'],
    visual: 'grid',
    links: [{ label: 'Code sur GitHub', href: 'https://github.com/Elitenimro203/gestpresence' }],
    screenshots: [],
    fr: {
      category: 'Gestion · Présences',
      status: 'Projet de développement',
      description: 'Application de gestion des présences et d’enregistrement des absences.',
      context: 'Application de gestion de présence en milieu universitaire, réalisée en 2026. Le dépôt est public sur GitHub.',
      role: null, learned: [], metrics: [],
    },
    en: {
      category: 'Operations · Attendance',
      status: 'Development project',
      description: 'An attendance management app that records absences.',
      context: 'Attendance management for a university setting, built in 2026. The repository is public on GitHub.',
      role: null, learned: [], metrics: [],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Champs encore à renseigner avant publication (affichés en développement uniquement). */
export function missingFields(project: Project, locale: Locale): string[] {
  const t = project[locale];
  const fr = locale === 'fr';
  const missing: string[] = [];
  if (!t.role) missing.push(fr ? 'rôle précis' : 'your exact role');
  if (t.metrics.length === 0) missing.push(fr ? 'résultats chiffrés' : 'measured results');
  if (t.learned.length === 0) missing.push(fr ? 'ce que j’ai appris' : 'what I learned');
  if (project.screenshots.length === 0) missing.push(fr ? 'captures' : 'screenshots');
  if (project.links.length === 0 && !project.privateRepo) missing.push(fr ? 'lien (GitHub ou démo)' : 'link (GitHub or demo)');
  return missing;
}
