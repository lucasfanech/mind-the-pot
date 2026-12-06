// Beschriftungen für Steckbriefe und Ratgeber (de).
import type { Dict } from '../fr/index.ts';

export default {
  category: {
    interieur: 'Zimmerpflanzen',
    succulente: 'Sukkulenten',
    balcon: 'Balkon',
    aromatique: 'Kräuter',
    potager: 'Gemüse',
  },
  light: {
    soleil: 'Volle Sonne',
    vive: 'Helles Licht',
    indirecte: 'Indirektes Licht',
    'mi-ombre': 'Halbschatten',
  },
  humidity: {
    faible: 'Verträgt trockene Luft',
    moyenne: 'Mittlere Luftfeuchte',
    elevee: 'Feuchte Luft',
  },
  level: { 1: 'Leicht', 2: 'Mittel', 3: 'Anspruchsvoll' },
  pet: {
    safe: 'Unbedenklich für Haustiere',
    toxic: 'Giftig für Katzen und Hunde',
    unknown: 'Giftigkeit unbekannt',
  },
  allYear: 'ganzjährig',
  monthRange: (from: string, to: string) => `${from} → ${to}`,
  rooms: {
    living: 'Wohnzimmer',
    bedroom: 'Schlafzimmer',
    kitchen: 'Küche',
    office: 'Büro',
    bathroom: 'Bad',
    balcony: 'Balkon',
    garden: 'Garten',
  },
  tags: ['Helles Licht', 'Halbschatten', 'Empfindlich', 'Tierfreundlich', 'Gefiltertes Wasser', 'Terrakottatopf', 'Steckling'],
  guideGroups: {
    bases: 'Die Grundlagen',
    entretien: 'Pflege',
    potager: 'Gemüsegarten',
    sereinement: 'Entspannt verreisen',
  },
  trefle: {
    tipSibling: (species: string) =>
      `Rhythmen aus dem Steckbrief ${species} (gleiche botanische Gattung). Mit jeder Prüfung der Erde werden sie genauer.`,
    tipDefault: 'Erste Richtwerte für diese Art von Pflanze. Mit jeder Prüfung der Erde werden sie genauer.',
    water: {
      interieur: 'Wenn die oberen 2–3 cm Erde trocken sind.',
      succulente: 'Nur wenn die Erde ganz trocken ist.',
      balcon: 'Wenn die Erde oben trocken ist, im Sommer öfter.',
      aromatique: 'Erde leicht feucht, nie nass.',
      potager: 'Am Fuß, abends, sobald die Erde oben abtrocknet.',
    },
  },
} satisfies Dict['labels'];
