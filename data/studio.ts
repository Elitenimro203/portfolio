// Maquettes de refonte réalisées en prospection (captures dans public/images/studio/).
export type StudioItem = { slug: string; name: string; domain: string; fr: string; en: string };

export const studio: StudioItem[] = [
  { slug: 'axe-group', name: 'Groupe AXE', domain: 'axe-group.com', fr: 'Industrie · Tôlerie fine', en: 'Industry · Sheet metal' },
  { slug: 'archicrea', name: 'ARCHICREA', domain: 'archicrea-ci.com', fr: 'Architecture bioclimatique', en: 'Bioclimatic architecture' },
  { slug: 'kubik', name: 'Kubik', domain: 'kubik-db.com', fr: 'Aménagement de bureaux', en: 'Office design & build' },
  { slug: 'abidjaninteriors', name: 'Interiors', domain: 'abidjaninteriors.com', fr: 'Design d’intérieur', en: 'Interior design' },
  { slug: 'gci-btp', name: 'GCI BTP', domain: 'gci-btp.net', fr: 'Construction', en: 'Construction' },
  { slug: 'audconcept', name: 'AUD Concept', domain: 'audconcept-ci.com', fr: 'Architecture & urbanisme', en: 'Architecture & urban planning' },
];
