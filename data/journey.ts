export type JourneyKind = 'formation' | 'experience' | 'certification' | 'projet';

type EntryText = { period: string; title: string; place: string; detail?: string };

export type JourneyEntry = {
  kind: JourneyKind;
  year: string;
  /** Slug d'une page projet interne. */
  project?: string;
  fr: EntryText;
  en: EntryText;
};

// Du plus récent au plus ancien. Dates à relire avant publication.
export const journey: JourneyEntry[] = [
  {
    kind: 'certification', year: '2026',
    fr: { period: '25 sept. 2026', title: 'AI for Good Impact Initiative — Training of trainers', place: 'UIT (ITU), avec IHFC / IIT Delhi, Google et Giga', detail: 'Formation de formateurs destinée aux enseignants en Côte d’Ivoire. Certificat de participation.' },
    en: { period: 'Sep 25, 2026', title: 'AI for Good Impact Initiative — Training of trainers', place: 'ITU, with IHFC / IIT Delhi, Google and Giga', detail: 'Train-the-trainer workshop for teachers in Côte d’Ivoire. Certificate of participation.' },
  },
  {
    kind: 'certification', year: '2026',
    fr: { period: '15 août 2026', title: 'Apply AI : Analyze Customer Reviews', place: 'Cisco Networking Academy' },
    en: { period: 'Aug 15, 2026', title: 'Apply AI: Analyze Customer Reviews', place: 'Cisco Networking Academy' },
  },
  {
    kind: 'projet', year: '2026', project: 'greengrow',
    fr: { period: 'Juin – juil. 2026', title: 'GreenGrow', place: 'Startup et projet de fin d’études · Orange Summer Challenge', detail: 'Diagnostic des maladies des plantes par IA et suivi de capteurs.' },
    en: { period: 'Jun – Jul 2026', title: 'GreenGrow', place: 'Startup and final-year project · Orange Summer Challenge', detail: 'AI plant-disease diagnosis and sensor monitoring.' },
  },
  {
    kind: 'projet', year: '2026', project: 'vigie-des-eaux',
    fr: { period: '2026', title: 'SIREXE Hackathon — Vigie des Eaux', place: 'Équipe de cinq · Mines, Pétrole et Énergie', detail: 'Surveillance des impacts hydriques des activités minières.' },
    en: { period: '2026', title: 'SIREXE Hackathon — Vigie des Eaux', place: 'Team of five · Mining, Oil & Energy', detail: 'Monitoring the impact of mining on water.' },
  },
  {
    kind: 'formation', year: '2026',
    fr: { period: '2025 – 2027', title: 'Master MBDS — Mobiquité, Big Data et Systèmes', place: 'ESATIC, Abidjan', detail: 'M1 en 2025, M2 en cours (2026-2027).' },
    en: { period: '2025 – 2027', title: 'MSc MBDS — Mobility, Big Data & Systems', place: 'ESATIC, Abidjan', detail: 'First year in 2025, second year in progress (2026-2027).' },
  },
  {
    kind: 'formation', year: '2025',
    fr: { period: '2023 – 2025', title: 'Licence professionnelle — Développement d’applications et SI', place: 'ESATIC, Abidjan', detail: 'Obtenue en 2025.' },
    en: { period: '2023 – 2025', title: 'Professional Bachelor — Application development & information systems', place: 'ESATIC, Abidjan', detail: 'Graduated in 2025.' },
  },
  {
    kind: 'experience', year: '2025',
    fr: { period: 'Janv. – avr. 2025', title: 'Stage de développeur full-stack', place: 'CODIVAL', detail: 'Laravel : plateforme de gestion des incidents de sécurité.' },
    en: { period: 'Jan – Apr 2025', title: 'Full-stack developer intern', place: 'CODIVAL', detail: 'Laravel: a security incident management platform.' },
  },
  {
    kind: 'certification', year: '2024',
    fr: { period: '27 nov. 2024', title: 'Je fabrique mon objet connecté', place: 'Orange Digital Center · FabLab Solidaire', detail: 'Atelier de 12 heures sur la conception d’un objet connecté.' },
    en: { period: 'Nov 27, 2024', title: 'Build your own connected device', place: 'Orange Digital Center · FabLab Solidaire', detail: '12-hour IoT design workshop.' },
  },
  {
    kind: 'projet', year: '2023',
    fr: { period: '2023', title: 'Projets académiques', place: 'ESATIC, Abidjan', detail: 'Automatisation d’un parking (React et OpenCV) et gestion d’un parc de véhicules (Windev).' },
    en: { period: '2023', title: 'Academic projects', place: 'ESATIC, Abidjan', detail: 'Parking automation (React and OpenCV) and vehicle fleet management (Windev).' },
  },
  {
    kind: 'formation', year: '2022',
    fr: { period: '2019 – 2022', title: 'Licence en informatique, option génie logiciel', place: 'UTA, Abidjan' },
    en: { period: '2019 – 2022', title: 'Bachelor in Computer Science, software engineering', place: 'UTA, Abidjan' },
  },
];

/** Compétences rangées le long du pipeline donnée → modèle → produit. `growing` = en cours d'apprentissage. */
export type PipelineStage = { key: 'data' | 'model' | 'product'; solid: string[]; growing: string[] };

export const pipeline: PipelineStage[] = [
  { key: 'data', solid: ['SQL', 'PostgreSQL', 'MongoDB', 'Merise'], growing: ['Data engineering', 'PostGIS'] },
  { key: 'model', solid: ['Python'], growing: ['Applied AI', 'Gemini API', 'OpenCV'] },
  { key: 'product', solid: ['FastAPI', 'Laravel', 'Git', 'HTML / CSS'], growing: ['React', 'TypeScript', 'Next.js', 'UI design'] },
];
