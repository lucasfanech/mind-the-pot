// Catalogue de plantes : fiches de soin et rythmes de départ indicatifs.
// Le calendrier adaptatif affine ensuite les rythmes à partir de ce que l'utilisateur observe.
import { liveRecord, tr } from '../i18n/index.ts';
import { shiftMonth } from './hemisphere.ts';
import type { CareType } from './types.ts';

export type SpeciesCategory = 'interieur' | 'succulente' | 'balcon' | 'aromatique' | 'potager';
export type Light = 'soleil' | 'vive' | 'indirecte' | 'mi-ombre';
export type Humidity = 'faible' | 'moyenne' | 'elevee';
/**
 * Mois 1–12, bornes incluses ; [11, 2] = de novembre à février.
 * Calendrier de l'hémisphère nord : décalé de 6 mois à l'affichage et au calcul dans le sud (lib/hemisphere).
 */
export type MonthRange = [number, number];

export interface SpeciesPreset {
  id: string;
  name: string;
  latin?: string;
  category: SpeciesCategory;
  intervals: Partial<Record<CareType, number>>;
  light: Light;
  humidity: Humidity;
  /** true : sans danger pour chats et chiens · false : toxique · absent : non renseigné. */
  petSafe?: boolean;
  /** 1 facile · 2 intermédiaire · 3 exigeante */
  level: 1 | 2 | 3;
  /** Quand arroser, en une phrase. */
  water: string;
  tip: string;
  tags?: string[];
  sitterNote?: string;
  /** Semis ou plantation. */
  sow?: MonthRange;
  /** Récolte (ou floraison) : les rappels de récolte ne tombent que pendant ces mois. */
  harvest?: MonthRange;
  /** Fiche construite à partir de la base botanique Trefle (sinon : fiche du catalogue). */
  source?: 'trefle';
  /** Fiche Trefle : id de la fiche sœur du catalogue dont viennent les rythmes, ou '' (rythmes de la catégorie). */
  basedOn?: string;
  family?: string;
  imageUrl?: string;
}

const category = (id: SpeciesCategory, icon: string) => ({
  icon,
  get label() {
    return tr().labels.category[id];
  },
});

export const CATEGORY_META: Record<SpeciesCategory, { label: string; icon: string }> = {
  interieur: category('interieur', 'potted_plant'),
  succulente: category('succulente', 'flower'),
  balcon: category('balcon', 'wb_sunny'),
  aromatique: category('aromatique', 'leaf'),
  potager: category('potager', 'carrot'),
};

export const CATEGORIES = Object.keys(CATEGORY_META) as SpeciesCategory[];

export const LIGHT_LABEL: Record<Light, string> = liveRecord<Light>(['soleil', 'vive', 'indirecte', 'mi-ombre'], (d) => d.labels.light);

export const HUMIDITY_LABEL: Record<Humidity, string> = liveRecord<Humidity>(['faible', 'moyenne', 'elevee'], (d) => d.labels.humidity);

export const LEVEL_LABEL: Record<1 | 2 | 3, string> = liveRecord<1 | 2 | 3>([1, 2, 3], (d) => d.labels.level);

export function petLabel(s: SpeciesPreset): string {
  const t = tr().labels.pet;
  if (s.petSafe === true) return t.safe;
  if (s.petSafe === false) return t.toxic;
  return t.unknown;
}

export const SPECIES: SpeciesPreset[] = [
  // ---------- Intérieur ----------
  {
    id: 'monstera', name: 'Monstera Deliciosa', latin: 'Monstera deliciosa', category: 'interieur',
    intervals: { water: 10, fertilize: 30, rotate: 14, repot: 365 }, light: 'indirecte', humidity: 'moyenne', petSafe: false, level: 1,
    water: 'Quand les 3 premiers cm de terre sont secs.',
    tip: "Un tuteur en fibre de coco l'aide à faire de grandes feuilles découpées.",
    tags: ['Lumière vive'], sitterNote: "1 verre d'eau si terre sèche",
  },
  {
    id: 'ficus-lyrata', name: 'Ficus Lyrata', latin: 'Ficus lyrata', category: 'interieur',
    intervals: { water: 12, fertilize: 30, rotate: 14 }, light: 'vive', humidity: 'moyenne', petSafe: false, level: 3,
    water: 'Quand la moitié supérieure du pot est sèche.',
    tip: "Il déteste être déplacé : trouve-lui une place lumineuse et n'y touche plus.",
    tags: ['Fragile'], sitterNote: "Ne pas déplacer · 1 verre d'eau si terre sèche",
  },
  {
    id: 'ficus-elastica', name: 'Caoutchouc', latin: 'Ficus elastica', category: 'interieur',
    intervals: { water: 10, fertilize: 30, rotate: 14 }, light: 'vive', humidity: 'moyenne', petSafe: false, level: 1,
    water: 'Quand les 3 premiers cm sont secs.',
    tip: "Essuie ses grandes feuilles avec un chiffon humide : elles captent mieux la lumière.",
  },
  {
    id: 'calathea', name: 'Calathea Orbifolia', latin: 'Goeppertia orbifolia', category: 'interieur',
    intervals: { water: 7, mist: 3, fertilize: 30 }, light: 'indirecte', humidity: 'elevee', petSafe: true, level: 3,
    water: 'Terre légèrement humide, jamais détrempée.',
    tip: 'Eau filtrée ou de pluie : le calcaire brunit le bout des feuilles.',
    tags: ['Eau filtrée', 'Sans animaux'], sitterNote: 'Brumiser les feuilles · eau filtrée',
  },
  {
    id: 'maranta', name: 'Maranta', latin: 'Maranta leuconeura', category: 'interieur',
    intervals: { water: 7, mist: 4, fertilize: 30 }, light: 'indirecte', humidity: 'elevee', petSafe: true, level: 2,
    water: 'Terre légèrement humide en permanence.',
    tip: "Ses feuilles se replient le soir : c'est normal, on l'appelle la plante qui prie.",
  },
  {
    id: 'pothos', name: 'Pothos doré', latin: 'Epipremnum aureum', category: 'interieur',
    intervals: { water: 9, fertilize: 30, prune: 90 }, light: 'indirecte', humidity: 'moyenne', petSafe: false, level: 1,
    water: 'Quand la terre est sèche sur la moitié du pot.',
    tip: 'Des feuilles qui ramollissent signalent la soif ; il repart vite après un arrosage.',
    sitterNote: 'Arroser si les feuilles ramollissent',
  },
  {
    id: 'philodendron', name: 'Philodendron', latin: 'Philodendron hederaceum', category: 'interieur',
    intervals: { water: 9, fertilize: 30, prune: 90 }, light: 'indirecte', humidity: 'moyenne', petSafe: false, level: 1,
    water: 'Quand les 3 premiers cm sont secs.',
    tip: "Pince les tiges trop longues pour qu'il devienne plus touffu.",
  },
  {
    id: 'pilea', name: 'Pilea Peperomioides', latin: 'Pilea peperomioides', category: 'interieur',
    intervals: { water: 7, rotate: 7, fertilize: 30 }, light: 'vive', humidity: 'moyenne', petSafe: true, level: 1,
    water: 'Quand la terre est sèche sur 2 à 3 cm.',
    tip: 'Tourne-la chaque semaine : elle penche vite vers la fenêtre. Ses rejets se rempotent facilement.',
    sitterNote: 'Un demi-verre si terre sèche',
  },
  {
    id: 'peperomia', name: 'Peperomia', latin: 'Peperomia obtusifolia', category: 'interieur',
    intervals: { water: 12, fertilize: 45 }, light: 'indirecte', humidity: 'moyenne', petSafe: true, level: 1,
    water: 'Quand la terre est presque sèche.',
    tip: "Ses feuilles charnues stockent l'eau : mieux vaut l'oublier que la noyer.",
  },
  {
    id: 'zamioculcas', name: 'Zamioculcas', latin: 'Zamioculcas zamiifolia', category: 'interieur',
    intervals: { water: 14, fertilize: 45 }, light: 'mi-ombre', humidity: 'faible', petSafe: false, level: 1,
    water: 'Seulement quand la terre est entièrement sèche.',
    tip: "Ses rhizomes stockent l'eau : l'excès d'arrosage est son seul vrai ennemi.",
    tags: ['Mi-ombre'], sitterNote: "Pas d'eau sauf terre très sèche",
  },
  {
    id: 'sansevieria', name: 'Sansevieria', latin: 'Dracaena trifasciata', category: 'interieur',
    intervals: { water: 21, fertilize: 60 }, light: 'mi-ombre', humidity: 'faible', petSafe: false, level: 1,
    water: "Quand la terre est sèche jusqu'au fond, encore moins l'hiver.",
    tip: "Elle supporte l'ombre et l'oubli, mais pas les pieds dans l'eau.",
    tags: ['Mi-ombre'], sitterNote: "Pas d'eau pendant la garde",
  },
  {
    id: 'strelitzia', name: 'Strelitzia', latin: 'Strelitzia reginae', category: 'interieur',
    intervals: { water: 8, fertilize: 30, mist: 7 }, light: 'soleil', humidity: 'moyenne', petSafe: false, level: 2,
    water: 'Quand les 5 premiers cm sont secs.',
    tip: 'Plus elle a de lumière, plus elle pousse ; les feuilles fendues sont naturelles.',
    tags: ['Lumière vive'],
  },
  {
    id: 'orchidee', name: 'Orchidée Phalaenopsis', latin: 'Phalaenopsis', category: 'interieur',
    intervals: { water: 10, fertilize: 30, mist: 4 }, light: 'indirecte', humidity: 'elevee', petSafe: true, level: 2,
    water: 'Tremper le pot 10 min quand les racines deviennent grises.',
    tip: 'Après la floraison, coupe la tige au-dessus du 2e nœud pour une nouvelle floraison.',
    tags: ['Fragile'], sitterNote: 'Tremper le pot 10 min si racines grises',
  },
  {
    id: 'fougere-boston', name: 'Fougère de Boston', latin: 'Nephrolepis exaltata', category: 'interieur',
    intervals: { water: 4, mist: 2, fertilize: 30 }, light: 'mi-ombre', humidity: 'elevee', petSafe: true, level: 2,
    water: 'Terre toujours fraîche, jamais sèche.',
    tip: 'Une salle de bain lumineuse lui convient parfaitement.',
    tags: ['Mi-ombre'],
  },
  {
    id: 'asplenium', name: "Fougère nid d'oiseau", latin: 'Asplenium nidus', category: 'interieur',
    intervals: { water: 6, mist: 4, fertilize: 30 }, light: 'mi-ombre', humidity: 'elevee', petSafe: true, level: 2,
    water: 'Terre légèrement humide ; arroser autour du cœur, pas dedans.',
    tip: "Ne verse pas l'eau au centre de la rosette : elle pourrirait.",
  },
  {
    id: 'alocasia', name: 'Alocasia', latin: 'Alocasia × amazonica', category: 'interieur',
    intervals: { water: 7, mist: 4, fertilize: 30 }, light: 'indirecte', humidity: 'elevee', petSafe: false, level: 3,
    water: 'Quand les 2 premiers cm sont secs.',
    tip: "Elle peut perdre ses feuilles en hiver et repartir au printemps : patience.",
    tags: ['Fragile'],
  },
  {
    id: 'spathiphyllum', name: 'Fleur de lune', latin: 'Spathiphyllum wallisii', category: 'interieur',
    intervals: { water: 7, mist: 7, fertilize: 30 }, light: 'mi-ombre', humidity: 'moyenne', petSafe: false, level: 1,
    water: 'Quand la surface est sèche.',
    tip: "Elle s'affaisse quand elle a soif et se redresse quelques heures après l'arrosage.",
  },
  {
    id: 'chlorophytum', name: 'Plante araignée', latin: 'Chlorophytum comosum', category: 'interieur',
    intervals: { water: 7, fertilize: 30 }, light: 'indirecte', humidity: 'moyenne', petSafe: true, level: 1,
    water: 'Quand les 2 premiers cm sont secs.',
    tip: "Ses petits rejets suspendus s'enracinent dans un verre d'eau : parfaits à offrir.",
  },
  {
    id: 'dracaena', name: 'Dracaena', latin: 'Dracaena marginata', category: 'interieur',
    intervals: { water: 12, fertilize: 45 }, light: 'indirecte', humidity: 'faible', petSafe: false, level: 1,
    water: 'Quand la moitié du pot est sèche.',
    tip: "Les pointes brunes viennent souvent du chlore : laisse reposer l'eau une nuit.",
  },
  {
    id: 'areca', name: 'Palmier Areca', latin: 'Dypsis lutescens', category: 'interieur',
    intervals: { water: 7, mist: 4, fertilize: 30 }, light: 'vive', humidity: 'elevee', petSafe: true, level: 2,
    water: 'Terre légèrement humide au printemps et en été.',
    tip: "Coupe les palmes sèches à la base ; brumise-le quand le chauffage assèche l'air.",
  },
  {
    id: 'kentia', name: 'Palmier Kentia', latin: 'Howea forsteriana', category: 'interieur',
    intervals: { water: 10, fertilize: 45 }, light: 'mi-ombre', humidity: 'moyenne', petSafe: true, level: 1,
    water: 'Quand les 3 premiers cm sont secs.',
    tip: 'Un palmier élégant qui tolère les pièces peu lumineuses.',
  },
  {
    id: 'hoya', name: 'Hoya', latin: 'Hoya carnosa', category: 'interieur',
    intervals: { water: 12, fertilize: 30 }, light: 'vive', humidity: 'moyenne', petSafe: true, level: 2,
    water: 'Quand la terre est complètement sèche.',
    tip: 'Ne coupe pas les tiges qui ont fleuri : les fleurs reviennent au même endroit.',
  },
  {
    id: 'anthurium', name: 'Anthurium', latin: 'Anthurium andraeanum', category: 'interieur',
    intervals: { water: 7, mist: 4, fertilize: 30 }, light: 'indirecte', humidity: 'elevee', petSafe: false, level: 2,
    water: 'Quand les 2 premiers cm sont secs.',
    tip: 'Un engrais pour plantes à fleurs prolonge sa floraison.',
  },
  {
    id: 'begonia', name: 'Bégonia maculata', latin: 'Begonia maculata', category: 'interieur',
    intervals: { water: 7, fertilize: 30, prune: 60 }, light: 'indirecte', humidity: 'elevee', petSafe: false, level: 2,
    water: 'Quand la surface est sèche, sans mouiller les feuilles.',
    tip: "Ne brumise pas ses feuilles : un plateau de billes d'argile humides suffit.",
  },
  {
    id: 'fittonia', name: 'Fittonia', latin: 'Fittonia albivenis', category: 'interieur',
    intervals: { water: 4, mist: 3 }, light: 'mi-ombre', humidity: 'elevee', petSafe: true, level: 2,
    water: 'Terre toujours légèrement humide.',
    tip: "Elle s'effondre quand elle a soif et se relève en une heure : un vrai indicateur.",
  },
  {
    id: 'tradescantia', name: 'Tradescantia', latin: 'Tradescantia zebrina', category: 'interieur',
    intervals: { water: 7, fertilize: 30, prune: 60 }, light: 'vive', humidity: 'moyenne', petSafe: false, level: 1,
    water: 'Quand les 2 premiers cm sont secs.',
    tip: "Ses boutures s'enracinent en quelques jours dans l'eau ; pince-la pour un port dense.",
  },
  {
    id: 'lierre', name: 'Lierre', latin: 'Hedera helix', category: 'interieur',
    intervals: { water: 7, mist: 7, prune: 90 }, light: 'indirecte', humidity: 'moyenne', petSafe: false, level: 1,
    water: 'Quand la surface est sèche.',
    tip: "Il aime la fraîcheur : évite le rebord au-dessus d'un radiateur.",
  },
  {
    id: 'schefflera', name: 'Schefflera', latin: 'Schefflera arboricola', category: 'interieur',
    intervals: { water: 10, fertilize: 30, prune: 180 }, light: 'vive', humidity: 'moyenne', petSafe: false, level: 1,
    water: 'Quand les 3 premiers cm sont secs.',
    tip: "Taille le sommet pour qu'il se ramifie au lieu de monter en une seule tige.",
  },
  {
    id: 'yucca', name: 'Yucca', latin: 'Yucca elephantipes', category: 'interieur',
    intervals: { water: 14, fertilize: 45 }, light: 'soleil', humidity: 'faible', petSafe: false, level: 1,
    water: 'Quand la terre est sèche aux deux tiers.',
    tip: "Il adore le soleil direct et peut passer l'été dehors.",
  },

  // ---------- Succulentes ----------
  {
    id: 'aloe', name: 'Aloe vera', latin: 'Aloe vera', category: 'succulente',
    intervals: { water: 18, repot: 730 }, light: 'soleil', humidity: 'faible', petSafe: false, level: 1,
    water: 'Quand la terre est totalement sèche.',
    tip: 'Un pot en terre cuite et un substrat drainant évitent la pourriture.',
    tags: ['Lumière vive'],
  },
  {
    id: 'cactus', name: 'Cactus', category: 'succulente',
    intervals: { water: 21 }, light: 'soleil', humidity: 'faible', level: 1,
    water: "Toutes les 2 à 3 semaines en été, presque pas l'hiver.",
    tip: 'Un hiver au frais et au sec favorise la floraison au printemps.',
    tags: ['Lumière vive'],
  },
  {
    id: 'crassula', name: 'Arbre de jade', latin: 'Crassula ovata', category: 'succulente',
    intervals: { water: 14, repot: 730 }, light: 'soleil', humidity: 'faible', petSafe: false, level: 1,
    water: "Quand la terre est sèche jusqu'au fond.",
    tip: "Des feuilles fripées signalent la soif ; molles et translucides, un excès d'eau.",
  },
  {
    id: 'echeveria', name: 'Echeveria', latin: 'Echeveria elegans', category: 'succulente',
    intervals: { water: 14 }, light: 'soleil', humidity: 'faible', petSafe: true, level: 1,
    water: 'Quand la terre est totalement sèche, sans mouiller la rosette.',
    tip: "Si elle s'étire et pâlit, elle manque de lumière.",
  },
  {
    id: 'haworthia', name: 'Haworthia', latin: 'Haworthiopsis attenuata', category: 'succulente',
    intervals: { water: 14 }, light: 'vive', humidity: 'faible', petSafe: true, level: 1,
    water: 'Quand la terre est sèche.',
    tip: "Une petite succulente qui se contente d'une fenêtre sans soleil direct.",
  },
  {
    id: 'senecio', name: 'Collier de perles', latin: 'Curio rowleyanus', category: 'succulente',
    intervals: { water: 12 }, light: 'vive', humidity: 'faible', petSafe: false, level: 2,
    water: 'Quand les perles commencent à se rider.',
    tip: 'Arrose par la soucoupe pour ne pas faire pourrir les tiges au ras du pot.',
  },

  // ---------- Balcon ----------
  {
    id: 'olivier', name: 'Olivier en pot', latin: 'Olea europaea', category: 'balcon',
    intervals: { water: 7, fertilize: 30, prune: 365, repot: 730 }, light: 'soleil', humidity: 'faible', level: 2,
    water: 'Quand la terre est sèche sur 5 cm, plus souvent en été.',
    tip: "En pot, protège ses racines du gel avec un voile, ou rentre-le si l'hiver est rude.",
  },
  {
    id: 'citronnier', name: 'Citronnier', latin: 'Citrus limon', category: 'balcon',
    intervals: { water: 5, fertilize: 21, mist: 7 }, light: 'soleil', humidity: 'moyenne', petSafe: false, level: 3,
    water: 'Dès que la surface est sèche, avec une eau peu calcaire.',
    tip: "Dehors l'été, dans une pièce fraîche et lumineuse l'hiver.",
  },
  {
    id: 'lavande', name: 'Lavande', latin: 'Lavandula angustifolia', category: 'balcon',
    intervals: { water: 7, prune: 365 }, light: 'soleil', humidity: 'faible', petSafe: false, level: 1,
    water: "Quand la terre est sèche, très peu l'hiver.",
    tip: 'Taille-la après la floraison, sans couper dans le vieux bois.',
    sow: [3, 5], harvest: [6, 8],
  },
  {
    id: 'geranium', name: 'Géranium', latin: 'Pelargonium', category: 'balcon',
    intervals: { water: 4, fertilize: 14, prune: 30 }, light: 'soleil', humidity: 'faible', petSafe: false, level: 1,
    water: 'Quand la terre est sèche en surface.',
    tip: "Retire les fleurs fanées pour qu'il refleurisse tout l'été.",
    sow: [4, 5],
  },

  // ---------- Aromatiques ----------
  {
    id: 'basilic', name: 'Basilic', latin: 'Ocimum basilicum', category: 'aromatique',
    intervals: { water: 3, prune: 14, harvest: 7 }, light: 'soleil', humidity: 'moyenne', petSafe: true, level: 1,
    water: 'Terre toujours fraîche ; arroser le matin, au pied.',
    tip: 'Pince les fleurs dès leur apparition : les feuilles restent tendres et parfumées.',
    tags: ['Lumière vive'], sow: [3, 5], harvest: [6, 9],
  },
  {
    id: 'persil', name: 'Persil', latin: 'Petroselinum crispum', category: 'aromatique',
    intervals: { water: 3, harvest: 7 }, light: 'vive', humidity: 'moyenne', petSafe: false, level: 1,
    water: 'Terre fraîche, sans excès.',
    tip: 'Coupe les tiges extérieures à la base : le cœur continue de produire.',
    sow: [3, 8], harvest: [5, 11],
  },
  {
    id: 'ciboulette', name: 'Ciboulette', latin: 'Allium schoenoprasum', category: 'aromatique',
    intervals: { water: 3, harvest: 10 }, light: 'vive', humidity: 'moyenne', petSafe: false, level: 1,
    water: 'Dès que la surface sèche.',
    tip: 'Coupe à 3 cm du sol : elle repousse plusieurs fois par saison.',
    sow: [3, 4], harvest: [4, 10],
  },
  {
    id: 'menthe', name: 'Menthe', latin: 'Mentha spicata', category: 'aromatique',
    intervals: { water: 3, prune: 30, harvest: 7 }, light: 'mi-ombre', humidity: 'moyenne', petSafe: false, level: 1,
    water: 'Terre toujours fraîche.',
    tip: 'Cultive-la seule dans son pot : elle envahit vite ses voisines.',
    sow: [3, 5], harvest: [5, 10],
  },
  {
    id: 'thym', name: 'Thym', latin: 'Thymus vulgaris', category: 'aromatique',
    intervals: { water: 10, prune: 180, harvest: 14 }, light: 'soleil', humidity: 'faible', level: 1,
    water: 'Quand la terre est bien sèche.',
    tip: "Un sol pauvre et drainant renforce son parfum. Se cueille toute l'année.",
    sow: [3, 5], harvest: [1, 12],
  },
  {
    id: 'romarin', name: 'Romarin', latin: 'Salvia rosmarinus', category: 'aromatique',
    intervals: { water: 10, prune: 180, harvest: 14 }, light: 'soleil', humidity: 'faible', petSafe: true, level: 1,
    water: 'Quand la terre est bien sèche.',
    tip: 'Cueille les jeunes pousses : il se ramifie et reste compact.',
    sow: [4, 5], harvest: [1, 12],
  },
  {
    id: 'coriandre', name: 'Coriandre', latin: 'Coriandrum sativum', category: 'aromatique',
    intervals: { water: 3, harvest: 7 }, light: 'vive', humidity: 'moyenne', level: 2,
    water: 'Terre fraîche, sans excès.',
    tip: 'Elle monte vite en graines quand il fait chaud : sèmes-en un peu toutes les 3 semaines.',
    sow: [3, 9], harvest: [5, 10],
  },

  // ---------- Potager ----------
  {
    id: 'tomate', name: 'Tomate', latin: 'Solanum lycopersicum', category: 'potager',
    intervals: { water: 2, fertilize: 14, prune: 7, harvest: 3 }, light: 'soleil', humidity: 'moyenne', petSafe: false, level: 2,
    water: 'Au pied, régulièrement, sans mouiller le feuillage.',
    tip: "Retire chaque semaine les gourmands, les pousses qui naissent à l'aisselle des feuilles.",
    sow: [3, 4], harvest: [7, 10],
  },
  {
    id: 'tomate-cerise', name: 'Tomate cerise', latin: 'Solanum lycopersicum var. cerasiforme', category: 'potager',
    intervals: { water: 2, fertilize: 14, prune: 7, harvest: 2 }, light: 'soleil', humidity: 'moyenne', petSafe: false, level: 1,
    water: "Au pied, tous les 1 à 2 jours en pot l'été.",
    tip: 'La plus facile en pot sur un balcon ensoleillé ; tuteure-la dès la plantation.',
    sow: [3, 4], harvest: [7, 10],
  },
  {
    id: 'fraisier', name: 'Fraisier', latin: 'Fragaria × ananassa', category: 'potager',
    intervals: { water: 3, fertilize: 21, harvest: 2 }, light: 'soleil', humidity: 'moyenne', petSafe: true, level: 1,
    water: 'Terre fraîche ; arroser au pied le matin.',
    tip: 'Coupe les stolons pour plus de fraises, ou garde-les pour faire de nouveaux plants.',
    sow: [3, 4], harvest: [5, 9],
  },
  {
    id: 'laitue', name: 'Laitue', latin: 'Lactuca sativa', category: 'potager',
    intervals: { water: 2, harvest: 7 }, light: 'vive', humidity: 'moyenne', level: 1,
    water: 'Terre toujours fraîche, surtout par temps chaud.',
    tip: "Récolte feuille à feuille par l'extérieur : la salade continue de pousser.",
    sow: [3, 8], harvest: [5, 10],
  },
  {
    id: 'radis', name: 'Radis', latin: 'Raphanus sativus', category: 'potager',
    intervals: { water: 2, harvest: 25 }, light: 'soleil', humidity: 'moyenne', level: 1,
    water: "Régulièrement : un manque d'eau les rend piquants et creux.",
    tip: 'Prêts en 3 à 4 semaines : sème un rang tous les 15 jours.',
    sow: [3, 9], harvest: [4, 10],
  },
  {
    id: 'courgette', name: 'Courgette', latin: 'Cucurbita pepo', category: 'potager',
    intervals: { water: 2, fertilize: 14, harvest: 3 }, light: 'soleil', humidity: 'moyenne', level: 2,
    water: 'Généreusement au pied, sans mouiller les feuilles.',
    tip: 'Cueille-les jeunes (15 à 20 cm) : la plante en produit davantage.',
    sow: [4, 5], harvest: [7, 9],
  },
  {
    id: 'piment', name: 'Piment', latin: 'Capsicum annuum', category: 'potager',
    intervals: { water: 3, fertilize: 14, harvest: 7 }, light: 'soleil', humidity: 'moyenne', level: 2,
    water: "Quand la surface est sèche ; il préfère un peu de sec à trop d'eau.",
    tip: "En pot, il peut passer l'hiver à l'intérieur et produire plusieurs années.",
    sow: [2, 3], harvest: [8, 10],
  },
  {
    id: 'haricot', name: 'Haricot vert', latin: 'Phaseolus vulgaris', category: 'potager',
    intervals: { water: 3, harvest: 3 }, light: 'soleil', humidity: 'moyenne', level: 1,
    water: 'Régulièrement à partir de la floraison.',
    tip: 'Cueille tous les 2 ou 3 jours, avant que les grains ne gonflent.',
    sow: [5, 7], harvest: [7, 9],
  },
  {
    id: 'concombre', name: 'Concombre', latin: 'Cucumis sativus', category: 'potager',
    intervals: { water: 2, fertilize: 14, harvest: 3 }, light: 'soleil', humidity: 'elevee', level: 2,
    water: 'Souvent et au pied, avec une eau à température ambiante.',
    tip: 'Fais-le grimper sur un treillis : les fruits restent propres et droits.',
    sow: [4, 5], harvest: [7, 9],
  },
];

/** Nom de base (français) de chaque fiche : une plante enregistrée dans une autre langue la retrouve quand même. */
const BASE_NAME = new Map(SPECIES.map((s) => [s.id, s.name]));

/**
 * Les textes des fiches sont écrits en français ; dans une autre langue, ils sont relus dans
 * `tr().species[id]` à chaque accès (repli : le texte de base).
 */
function localize(s: SpeciesPreset) {
  const base = { name: s.name, water: s.water, tip: s.tip, tags: s.tags, sitterNote: s.sitterNote };
  const text = () => tr().species[s.id];
  Object.defineProperties(s, {
    name: { get: () => text()?.name ?? base.name, enumerable: true, configurable: true },
    water: { get: () => text()?.water ?? base.water, enumerable: true, configurable: true },
    tip: { get: () => text()?.tip ?? base.tip, enumerable: true, configurable: true },
    tags: { get: () => (base.tags ? (text()?.tags ?? base.tags) : undefined), enumerable: true, configurable: true },
    sitterNote: { get: () => (base.sitterNote ? (text()?.sitterNote ?? base.sitterNote) : undefined), enumerable: true, configurable: true },
  });
}
SPECIES.forEach(localize);

const BY_ID = new Map(SPECIES.map((s) => [s.id, s]));
/** Fiches venues de Trefle : celles des résultats de recherche et celles des plantes enregistrées. */
const EXTRA = new Map<string, SpeciesPreset>();

/**
 * Fiche Trefle : ses conseils d'arrosage et son astuce viennent de la fiche sœur (même genre) ou de
 * sa catégorie ; ils suivent donc la langue de l'interface. Les fiches enregistrées avant `basedOn`
 * gardent leurs textes d'origine.
 */
function localizeTrefle(s: SpeciesPreset) {
  if (s.source !== 'trefle' || s.basedOn === undefined) return;
  const sibling = s.basedOn ? BY_ID.get(s.basedOn) : undefined;
  const category = s.category;
  Object.defineProperties(s, {
    water: { get: () => sibling?.water ?? tr().labels.trefle.water[category], enumerable: true, configurable: true },
    tip: {
      get: () => (sibling ? tr().labels.trefle.tipSibling(sibling.name) : tr().labels.trefle.tipDefault),
      enumerable: true,
      configurable: true,
    },
  });
}

export function registerSpecies(list: SpeciesPreset[]) {
  for (const s of list) {
    if (BY_ID.has(s.id)) continue;
    localizeTrefle(s);
    EXTRA.set(s.id, s);
  }
}

export function speciesById(id: string | undefined): SpeciesPreset | undefined {
  return id ? (BY_ID.get(id) ?? EXTRA.get(id)) : undefined;
}

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();
}

/** Fiche d'une plante : celle choisie à l'ajout, sinon celle dont le nom correspond exactement. */
export function speciesForPlant(plant: { species?: string; name: string }): SpeciesPreset | undefined {
  const byId = speciesById(plant.species);
  if (byId) return byId;
  const n = normalize(plant.name);
  return SPECIES.find(
    (s) => normalize(s.name) === n || normalize(BASE_NAME.get(s.id) ?? '') === n || (s.latin && normalize(s.latin) === n),
  );
}

export function searchSpecies(query: string, category?: SpeciesCategory): SpeciesPreset[] {
  const q = normalize(query);
  return SPECIES.filter(
    (s) => (!category || s.category === category) && (!q || normalize(`${s.name} ${s.latin ?? ''}`).includes(q)),
  );
}

/** Suggestions pendant la saisie du nom (4 au plus). */
export function findSpecies(query: string): SpeciesPreset[] {
  if (normalize(query).length < 2) return [];
  return searchSpecies(query).slice(0, 4);
}

/**
 * Nom, dans la langue de l'interface, d'un mois 1–12 du catalogue (calendrier nord) tel qu'il tombe
 * chez l'utilisateur : dans l'hémisphère sud, le juillet du catalogue s'affiche « janvier ».
 */
export function monthName(month: number): string {
  return tr().dates.months[(shiftMonth(month) - 1 + 12) % 12];
}

/** "mars → mai", "toute l'année" (mois du catalogue, affichés dans l'hémisphère de l'utilisateur). */
export function monthsLabel(range: MonthRange): string {
  const [a, b] = range;
  if ((b - a + 12) % 12 === 11) return tr().labels.allYear;
  if (a === b) return monthName(a);
  return tr().labels.monthRange(monthName(a), monthName(b));
}

/** Pièces proposées à l'ajout d'une plante, dans la langue de l'interface. */
export function defaultRooms(): string[] {
  return Object.values(tr().labels.rooms);
}

/** Pièce proposée à l'ajout selon la catégorie de la fiche. */
export function suggestedRoom(s: SpeciesPreset): string | undefined {
  if (s.category === 'potager' || s.category === 'balcon') return tr().labels.rooms.balcony;
  if (s.category === 'aromatique') return tr().labels.rooms.kitchen;
  return undefined;
}

/** Étiquettes proposées à l'ajout d'une plante. */
export function defaultTags(): string[] {
  return tr().labels.tags;
}

