export type Locale = 'fr' | 'en';

export const paths = {
  home: (l: Locale) => (l === 'fr' ? '/' : '/en'),
  project: (l: Locale, slug: string) => (l === 'fr' ? `/projets/${slug}` : `/en/projects/${slug}`),
};

const fr = {
  meta: {
    title: 'LOYI Peniel — Ingénierie logicielle, données & IA',
    description: 'Portfolio de LOYI Peniel, étudiant en Master Big Data à Abidjan qui se destine à l’ingénierie IA : des projets nés de besoins concrets, de l’agriculture urbaine à la surveillance des cours d’eau.',
  },
  nav: { method: 'Méthode', work: 'Expériences', studio: 'Studio', journal: 'Parcours', contact: 'Contact', cv: 'CV', skip: 'Aller au contenu', menu: 'Menu', close: 'Fermer', lang: 'English', langShort: 'EN', themeDark: 'Activer le thème sombre', themeLight: 'Activer le thème clair' },
  hero: {
    file: 'Fiche n° 001',
    titleA: 'Je transforme', titleB: 'les données en', titleC: 'solutions qui ont', titleEm: 'du sens.',
    title: 'Je transforme les idées en solutions qui ont', titleSense: 'du sens',
    colA: 'Étudiant en Master Big Data (MBDS) à l’ESATIC, je me forme pour devenir ingénieur en intelligence artificielle.',
    colB: 'Mes projets partent de données réelles (photos de plantes, cours d’eau, capteurs) pour aider des gens réels.',
    side: 'LOYI Kouassi Peniel — Abidjan', motto: 'Code · Build · Impact',
    lead: 'Étudiant en Master Big Data à l’ESATIC, je me forme pour devenir ingénieur IA. Mes projets partent de données réelles (photos de plantes, cours d’eau, capteurs) pour aider des gens réels.',
    ctaWork: 'Voir les expériences', ctaContact: 'Me contacter',
    status: 'Statut', statusV: 'M2 MBDS, ESATIC',
    seeking: 'Recherche', seekingV: 'Stage data / IA',
    base: 'Base', baseV: 'Abidjan, CI',
    detect: 'futur ingénieur IA',
    portraitAlt: 'Portrait professionnel de LOYI Peniel',
  },
  method: {
    index: '01 — Méthode',
    title: 'Je travaille sur toute la chaîne,', titleEm: 'de la donnée au produit.',
    lead: 'Une solution utile ne s’arrête pas au modèle. Je relie la collecte des données, l’IA et l’interface que les gens utilisent vraiment.',
    stages: {
      data: { name: 'Donnée', verb: 'Collecter, modéliser, stocker', proof: 'Les mesures des capteurs de GreenGrow, transmises en MQTT, et les données géospatiales de Vigie des Eaux.' },
      model: { name: 'Modèle', verb: 'Analyser, entraîner, intégrer', proof: 'Le diagnostic de maladies des plantes par IA de vision, et la détection de véhicules avec OpenCV pour un parking.' },
      product: { name: 'Produit', verb: 'Servir, concevoir, livrer', proof: 'Des API FastAPI et des tableaux de bord, et une plateforme Laravel livrée en stage chez CODIVAL.' },
    },
    solid: 'maîtrisé', growing: 'en progression', proofLabel: 'Sur le terrain', learning: 'J’apprends',
  },
  work: {
    index: '02 — Expériences',
    title: 'Cinq expériences,', titleEm: 'un même fil : des problèmes réels.',
    lead: 'Chaque projet est documenté comme une expérience : le problème, la méthode, ce qui a marché et ce que j’en retiens.',
    open: 'Ouvrir la fiche', exp: 'EXP',
    now: 'En ce moment', nowText: 'Je reconstruis GreenGrow en système physique : des bacs connectés (ESP32), des capteurs reliés en MQTT sur TLS et ce tableau de bord servi par FastAPI.', nowCap: 'Tableau de bord GreenGrow, données de capteurs simulées.', nowLink: 'Lire la fiche GreenGrow',
  },
  studio: {
    index: '03 — Studio',
    title: 'En parallèle,', titleEm: 'je conçois des sites web.',
    lead: 'Freelance à Abidjan : j’analyse le site d’une entreprise, puis je propose une refonte animée et responsive, du diagnostic au prototype.',
    note: 'Concepts réalisés de ma propre initiative, non commandés par les entreprises présentées.',
    concept: 'Concept de refonte', cta: 'Un site à refondre ? Parlons-en', pick: 'Choisir une maquette',
  },
  journal: {
    index: '04 — Parcours',
    title: 'Une progression,', titleEm: 'pas un inventaire.',
    kinds: { formation: 'Formation', experience: 'Expérience', certification: 'Certification', projet: 'Projet' },
    cv: 'Télécharger mon CV', cvNote: '(PDF, en français)', seeProject: 'Voir le projet',
  },
  contact: {
    index: '05 — Contact',
    title: 'Construisons quelque chose', titleEm: 'd’utile.',
    lead: 'Un stage en data ou en IA, une collaboration ou un projet web : écrivez-moi.',
    copy: 'Copier l’adresse', copied: 'Adresse copiée',
  },
  footer: { line: 'Code · Données · Impact', local: 'Heure à Abidjan', top: 'Haut de page' },
  project: {
    back: 'Toutes les expériences', context: 'Contexte', role: 'Mon rôle', results: 'Résultats', learned: 'Ce que j’en retiens', shots: 'Aperçu',
    status: 'Statut', domain: 'Domaine', stack: 'Technologies', year: 'Année', code: 'Code & démo',
    private: 'Dépôt privé : extraits et architecture présentés sur demande.', soon: 'Lien à venir.',
    next: 'Expérience suivante', draft: 'À compléter avant publication',
    draftNote: '(visible en développement uniquement)',
  },
};

export type Dict = typeof fr;

const en: Dict = {
  meta: {
    title: 'LOYI Peniel — Software engineering, data & AI',
    description: 'Portfolio of LOYI Peniel, a Big Data master’s student in Abidjan on the path to AI engineering: projects born from real needs, from urban farming to river monitoring.',
  },
  nav: { method: 'Method', work: 'Work', studio: 'Studio', journal: 'Journey', contact: 'Contact', cv: 'CV', skip: 'Skip to content', menu: 'Menu', close: 'Close', lang: 'Français', langShort: 'FR', themeDark: 'Switch to dark theme', themeLight: 'Switch to light theme' },
  hero: {
    file: 'File no. 001',
    titleA: 'I turn raw data', titleB: 'into solutions', titleC: 'that truly', titleEm: 'make sense.',
    title: 'I turn ideas into solutions that', titleSense: 'make sense',
    colA: 'A Big Data master’s student (MBDS) at ESATIC, training to become an artificial intelligence engineer.',
    colB: 'My projects start from real data (plant photos, rivers, sensors) to help real people.',
    side: 'LOYI Kouassi Peniel — Abidjan', motto: 'Code · Build · Impact',
    lead: 'A Big Data master’s student at ESATIC, training to become an AI engineer. My projects start from real data (plant photos, rivers, sensors) to help real people.',
    ctaWork: 'See the work', ctaContact: 'Get in touch',
    status: 'Status', statusV: 'MSc MBDS, ESATIC',
    seeking: 'Seeking', seekingV: 'Data / AI internship',
    base: 'Based in', baseV: 'Abidjan, CI',
    detect: 'future AI engineer',
    portraitAlt: 'Professional portrait of LOYI Peniel',
  },
  method: {
    index: '01 — Method',
    title: 'I work across the whole chain,', titleEm: 'from data to product.',
    lead: 'A useful solution doesn’t stop at the model. I connect data collection, AI and the interface people actually use.',
    stages: {
      data: { name: 'Data', verb: 'Collect, model, store', proof: 'Sensor readings from GreenGrow sent over MQTT, and geospatial data for Vigie des Eaux.' },
      model: { name: 'Model', verb: 'Analyse, train, integrate', proof: 'Plant-disease diagnosis with vision AI, and vehicle detection with OpenCV for a car park.' },
      product: { name: 'Product', verb: 'Serve, design, ship', proof: 'FastAPI services and dashboards, and a Laravel platform shipped during my internship at CODIVAL.' },
    },
    solid: 'proficient', growing: 'learning', proofLabel: 'In practice', learning: 'Learning',
  },
  work: {
    index: '02 — Work',
    title: 'Five experiments,', titleEm: 'one thread: real problems.',
    lead: 'Each project is written up like an experiment: the problem, the method, what worked and what I took away.',
    open: 'Open the file', exp: 'EXP',
    now: 'Right now', nowText: 'I am rebuilding GreenGrow as a physical system: connected planters (ESP32), sensors over MQTT/TLS and this dashboard served by FastAPI.', nowCap: 'GreenGrow dashboard, simulated sensor data.', nowLink: 'Read the GreenGrow file',
  },
  studio: {
    index: '03 — Studio',
    title: 'On the side,', titleEm: 'I design websites.',
    lead: 'Freelancing in Abidjan: I audit a company’s website, then propose an animated, responsive redesign, from diagnosis to prototype.',
    note: 'Self-initiated concepts, not commissioned by the companies shown.',
    concept: 'Redesign concept', cta: 'Need a redesign? Let’s talk', pick: 'Pick a mockup',
  },
  journal: {
    index: '04 — Journey',
    title: 'A progression,', titleEm: 'not an inventory.',
    kinds: { formation: 'Education', experience: 'Experience', certification: 'Certification', projet: 'Project' },
    cv: 'Download my CV', cvNote: '(PDF, in French)', seeProject: 'See the project',
  },
  contact: {
    index: '05 — Contact',
    title: 'Let’s build something', titleEm: 'useful.',
    lead: 'A data or AI internship, a collaboration or a web project: drop me a line.',
    copy: 'Copy address', copied: 'Address copied',
  },
  footer: { line: 'Code · Data · Impact', local: 'Time in Abidjan', top: 'Back to top' },
  project: {
    back: 'All work', context: 'Context', role: 'My role', results: 'Results', learned: 'What I took away', shots: 'Preview',
    status: 'Status', domain: 'Field', stack: 'Stack', year: 'Year', code: 'Code & demo',
    private: 'Private repository: excerpts and architecture available on request.', soon: 'Link coming soon.',
    next: 'Next experiment', draft: 'To complete before publishing',
    draftNote: '(only visible in development)',
  },
};

export const dict: Record<Locale, Dict> = { fr, en };

/** Traduction des compétences affichées dans le pipeline. */
export const skillLabel = (skill: string, l: Locale) =>
  l === 'fr' ? ({ 'Data engineering': 'Ingénierie des données', 'Applied AI': 'IA appliquée', 'Gemini API': 'API Gemini', 'UI design': 'Design d’interface' } as Record<string, string>)[skill] ?? skill : skill;
