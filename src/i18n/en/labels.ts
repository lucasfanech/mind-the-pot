// Labels for plant sheets and guides (en).
import type { Dict } from '../fr/index.ts';

export default {
  category: {
    interieur: 'Indoor',
    succulente: 'Succulents',
    balcon: 'Balcony',
    aromatique: 'Herbs',
    potager: 'Vegetables',
  },
  light: {
    soleil: 'Full sun',
    vive: 'Bright light',
    indirecte: 'Indirect light',
    'mi-ombre': 'Partial shade',
  },
  humidity: {
    faible: 'Tolerates dry air',
    moyenne: 'Average humidity',
    elevee: 'Humid air',
  },
  level: { 1: 'Easy', 2: 'Intermediate', 3: 'Demanding' },
  pet: {
    safe: 'Safe for pets',
    toxic: 'Toxic to cats and dogs',
    unknown: 'Toxicity unknown',
  },
  allYear: 'all year',
  monthRange: (from: string, to: string) => `${from} → ${to}`,
  rooms: {
    living: 'Living room',
    bedroom: 'Bedroom',
    kitchen: 'Kitchen',
    office: 'Office',
    bathroom: 'Bathroom',
    balcony: 'Balcony',
    garden: 'Garden',
  },
  tags: ['Bright light', 'Partial shade', 'Fragile', 'Pet-safe', 'Filtered water', 'Terracotta pot', 'Cutting'],
  guideGroups: {
    bases: 'The basics',
    entretien: 'Care',
    potager: 'Vegetable garden',
    sereinement: 'Travel worry-free',
  },
  trefle: {
    tipSibling: (species: string) =>
      `Rhythms taken from the ${species} sheet, a plant of the same botanical genus. They'll get more precise with every soil check.`,
    tipDefault: "Rough starting rhythms for this type of plant. They'll get more precise with every soil check.",
    water: {
      interieur: 'When the top 2–3 cm of soil is dry.',
      succulente: 'Only when the soil is completely dry.',
      balcon: 'When the soil surface is dry, more often in summer.',
      aromatique: 'Slightly moist soil, never soggy.',
      potager: 'At the base, in the evening, as soon as the surface dries.',
    },
  },
} satisfies Dict['labels'];
