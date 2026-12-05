// Etichette di schede e guide (it).
import type { Dict } from '../fr/index.ts';

export default {
  category: {
    interieur: 'Da interno',
    succulente: 'Succulente',
    balcon: 'Balcone',
    aromatique: 'Aromatiche',
    potager: 'Orto',
  },
  light: {
    soleil: 'Pieno sole',
    vive: 'Luce intensa',
    indirecte: 'Luce indiretta',
    'mi-ombre': "Mezz'ombra",
  },
  humidity: {
    faible: "Tollera l'aria secca",
    moyenne: 'Umidità media',
    elevee: 'Aria umida',
  },
  level: { 1: 'Facile', 2: 'Intermedia', 3: 'Esigente' },
  pet: {
    safe: 'Sicura per gli animali',
    toxic: 'Tossica per cani e gatti',
    unknown: 'Tossicità non indicata',
  },
  allYear: "tutto l'anno",
  monthRange: (from: string, to: string) => `${from} → ${to}`,
  rooms: {
    living: 'Soggiorno',
    bedroom: 'Camera da letto',
    kitchen: 'Cucina',
    office: 'Studio',
    bathroom: 'Bagno',
    balcony: 'Balcone',
    garden: 'Orto',
  },
  tags: ['Luce intensa', "Mezz'ombra", 'Delicata', 'Sicura per gli animali', 'Acqua filtrata', 'Vaso in terracotta', 'Talea'],
  guideGroups: {
    bases: 'Le basi',
    entretien: 'Cura',
    potager: 'Orto',
    sereinement: 'Partire sereni',
  },
  trefle: {
    tipSibling: (species: string) =>
      `Ritmi ripresi dalla scheda di ${species}, dello stesso genere botanico. Si affineranno a ogni controllo della terra.`,
    tipDefault: 'Ritmi di partenza indicativi per questo tipo di pianta. Si affineranno a ogni controllo della terra.',
    water: {
      interieur: 'Quando i primi 2-3 cm di terra sono asciutti.',
      succulente: 'Solo quando la terra è completamente asciutta.',
      balcon: "Quando la terra è asciutta in superficie, più spesso d'estate.",
      aromatique: 'Terra fresca, mai fradicia.',
      potager: 'Alla base, la sera, appena la superficie si asciuga.',
    },
  },
} satisfies Dict['labels'];
