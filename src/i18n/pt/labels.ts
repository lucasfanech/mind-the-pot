// Rótulos das fichas e dos guias (pt-BR).
import type { Dict } from '../fr/index.ts';

export default {
  category: {
    interieur: 'Dentro de casa',
    succulente: 'Suculentas',
    balcon: 'Varanda',
    aromatique: 'Ervas',
    potager: 'Horta',
  },
  light: {
    soleil: 'Sol pleno',
    vive: 'Luz intensa',
    indirecte: 'Luz indireta',
    'mi-ombre': 'Meia-sombra',
  },
  humidity: {
    faible: 'Tolera ar seco',
    moyenne: 'Umidade média',
    elevee: 'Ar úmido',
  },
  level: { 1: 'Fácil', 2: 'Intermediária', 3: 'Exigente' },
  pet: {
    safe: 'Segura para animais',
    toxic: 'Tóxica para cães e gatos',
    unknown: 'Toxicidade não informada',
  },
  allYear: 'o ano todo',
  monthRange: (from: string, to: string) => `${from} → ${to}`,
  rooms: {
    living: 'Sala',
    bedroom: 'Quarto',
    kitchen: 'Cozinha',
    office: 'Escritório',
    bathroom: 'Banheiro',
    balcony: 'Varanda',
    garden: 'Horta',
  },
  tags: ['Luz intensa', 'Meia-sombra', 'Delicada', 'Segura para pets', 'Água filtrada', 'Vaso de barro', 'Muda'],
  guideGroups: {
    bases: 'O básico',
    entretien: 'Cuidados',
    potager: 'Horta',
    sereinement: 'Viajar sem preocupação',
  },
  trefle: {
    tipSibling: (species: string) =>
      `Ritmos tirados da ficha de ${species}, do mesmo gênero botânico. Eles vão se ajustar a cada verificação da terra.`,
    tipDefault: 'Ritmos iniciais aproximados para este tipo de planta. Eles vão se ajustar a cada verificação da terra.',
    water: {
      interieur: 'Quando os primeiros 2 a 3 cm de terra estiverem secos.',
      succulente: 'Só quando a terra estiver completamente seca.',
      balcon: 'Quando a superfície da terra estiver seca, com mais frequência no verão.',
      aromatique: 'Terra úmida, nunca encharcada.',
      potager: 'Na base, no fim da tarde, assim que a superfície secar.',
    },
  },
} satisfies Dict['labels'];
