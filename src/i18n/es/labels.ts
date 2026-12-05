// Etiquetas de fichas y guías (es).
import type { Dict } from '../fr/index.ts';

export default {
  category: {
    interieur: 'Interior',
    succulente: 'Suculentas',
    balcon: 'Balcón',
    aromatique: 'Aromáticas',
    potager: 'Huerto',
  },
  light: {
    soleil: 'Pleno sol',
    vive: 'Luz intensa',
    indirecte: 'Luz indirecta',
    'mi-ombre': 'Semisombra',
  },
  humidity: {
    faible: 'Tolera el aire seco',
    moyenne: 'Humedad media',
    elevee: 'Aire húmedo',
  },
  level: { 1: 'Fácil', 2: 'Intermedia', 3: 'Exigente' },
  pet: {
    safe: 'Segura para mascotas',
    toxic: 'Tóxica para perros y gatos',
    unknown: 'Toxicidad no indicada',
  },
  allYear: 'todo el año',
  monthRange: (from: string, to: string) => `${from} → ${to}`,
  rooms: {
    living: 'Salón',
    bedroom: 'Dormitorio',
    kitchen: 'Cocina',
    office: 'Oficina',
    bathroom: 'Baño',
    balcony: 'Balcón',
    garden: 'Huerto',
  },
  tags: ['Luz intensa', 'Semisombra', 'Delicada', 'Apta para mascotas', 'Agua filtrada', 'Maceta de barro', 'Esqueje'],
  guideGroups: {
    bases: 'Lo básico',
    entretien: 'Cuidados',
    potager: 'Huerto',
    sereinement: 'Vacaciones tranquilas',
  },
  trefle: {
    tipSibling: (species: string) =>
      `Ritmos tomados de la ficha de ${species}, del mismo género botánico. Se irán afinando con cada revisión de la tierra.`,
    tipDefault: 'Ritmos iniciales orientativos para este tipo de planta. Se irán afinando con cada revisión de la tierra.',
    water: {
      interieur: 'Cuando los primeros 2 o 3 cm de tierra estén secos.',
      succulente: 'Solo cuando la tierra esté completamente seca.',
      balcon: 'Cuando la tierra esté seca en la superficie, más a menudo en verano.',
      aromatique: 'Tierra fresca, nunca encharcada.',
      potager: 'Al pie, al atardecer, en cuanto la superficie se seque.',
    },
  },
} satisfies Dict['labels'];
