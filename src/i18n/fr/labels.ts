// Libellés des fiches et des guides (src/lib/species.ts, src/lib/guides.ts, src/lib/trefle.ts).
export default {
  category: {
    interieur: 'Intérieur',
    succulente: 'Succulentes',
    balcon: 'Balcon',
    aromatique: 'Aromatiques',
    potager: 'Potager',
  },
  light: {
    soleil: 'Plein soleil',
    vive: 'Lumière vive',
    indirecte: 'Lumière indirecte',
    'mi-ombre': 'Mi-ombre',
  },
  humidity: {
    faible: 'Air sec toléré',
    moyenne: 'Humidité moyenne',
    elevee: 'Air humide',
  },
  level: { 1: 'Facile', 2: 'Intermédiaire', 3: 'Exigeante' },
  pet: {
    safe: 'Sans danger pour les animaux',
    toxic: 'Toxique pour chats et chiens',
    unknown: 'Toxicité non renseignée',
  },
  allYear: "toute l'année",
  /** « mars → mai » */
  monthRange: (from: string, to: string) => `${from} → ${to}`,
  /** Pièces proposées à l'ajout d'une plante (les 4 premières sont affichées d'office). */
  rooms: {
    living: 'Salon',
    bedroom: 'Chambre',
    kitchen: 'Cuisine',
    office: 'Bureau',
    bathroom: 'Salle de bain',
    balcony: 'Balcon',
    garden: 'Potager',
  },
  /** Étiquettes proposées à l'ajout d'une plante. */
  tags: ['Lumière vive', 'Mi-ombre', 'Fragile', 'Sans animaux', 'Eau filtrée', 'Pot terre cuite', 'Bouture'],
  guideGroups: {
    bases: 'Les bases',
    entretien: 'Entretien',
    potager: 'Potager',
    sereinement: 'Partir sereinement',
  },
  /** Fiches estimées à partir de Trefle. */
  trefle: {
    tipSibling: (species: string) =>
      `Rythmes repris de la fiche ${species}, du même genre botanique. Ils s'affineront à chaque vérification de la terre.`,
    tipDefault: "Rythmes de départ indicatifs pour ce type de plante. Ils s'affineront à chaque vérification de la terre.",
    water: {
      interieur: 'Quand les 2 à 3 premiers cm de terre sont secs.',
      succulente: 'Seulement quand la terre est entièrement sèche.',
      balcon: 'Quand la terre est sèche en surface, plus souvent en été.',
      aromatique: 'Terre fraîche, jamais détrempée.',
      potager: 'Au pied, le soir, dès que la terre sèche en surface.',
    },
  },
};
