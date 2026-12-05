// Fiches du catalogue en anglais (texte de base : src/lib/species.ts).
import type { SpeciesText } from '../types.ts';

const species: Record<string, SpeciesText> = {
  // ---------- Intérieur ----------
  monstera: {
    name: 'Monstera Deliciosa',
    water: 'When the top 3 cm of soil is dry.',
    tip: 'A coir pole helps it grow big, split leaves.',
    tags: ['Bright light'],
    sitterNote: '1 glass of water if the soil is dry',
  },
  'ficus-lyrata': {
    name: 'Fiddle-Leaf Fig',
    water: 'When the top half of the pot is dry.',
    tip: 'It hates being moved: find it a bright spot and leave it there.',
    tags: ['Fragile'],
    sitterNote: "Don't move it · 1 glass of water if the soil is dry",
  },
  'ficus-elastica': {
    name: 'Rubber Plant',
    water: 'When the top 3 cm are dry.',
    tip: "Wipe its big leaves with a damp cloth: they'll catch more light.",
  },
  calathea: {
    name: 'Calathea Orbifolia',
    water: 'Soil slightly moist, never soggy.',
    tip: 'Filtered water or rainwater: limescale turns the leaf tips brown.',
    tags: ['Filtered water', 'Pet-safe'],
    sitterNote: 'Mist the leaves · filtered water',
  },
  maranta: {
    name: 'Maranta',
    water: 'Keep the soil slightly moist at all times.',
    tip: "Its leaves fold up in the evening: that's normal, it's called the prayer plant.",
  },
  pothos: {
    name: 'Golden Pothos',
    water: 'When the soil is dry halfway down the pot.',
    tip: "Droopy leaves mean it's thirsty; it perks up quickly after watering.",
    sitterNote: 'Water if the leaves go limp',
  },
  philodendron: {
    name: 'Philodendron',
    water: 'When the top 3 cm are dry.',
    tip: 'Pinch back long stems to make it bushier.',
  },
  pilea: {
    name: 'Pilea Peperomioides',
    water: 'When the soil is dry 2 to 3 cm down.',
    tip: 'Turn it every week: it quickly leans toward the window. Its offshoots are easy to repot.',
    sitterNote: 'Half a glass if the soil is dry',
  },
  peperomia: {
    name: 'Peperomia',
    water: 'When the soil is almost dry.',
    tip: 'Its fleshy leaves store water: better to forget it than to drown it.',
  },
  zamioculcas: {
    name: 'ZZ Plant',
    water: 'Only when the soil is completely dry.',
    tip: 'Its rhizomes store water: overwatering is its only real enemy.',
    tags: ['Partial shade'],
    sitterNote: 'No water unless the soil is bone dry',
  },
  sansevieria: {
    name: 'Snake Plant',
    water: 'When the soil is dry all the way down, even less in winter.',
    tip: 'It tolerates shade and neglect, but not wet feet.',
    tags: ['Partial shade'],
    sitterNote: "No water while I'm away",
  },
  strelitzia: {
    name: 'Bird of Paradise',
    water: 'When the top 5 cm are dry.',
    tip: 'The more light it gets, the more it grows; split leaves are natural.',
    tags: ['Bright light'],
  },
  orchidee: {
    name: 'Phalaenopsis Orchid',
    water: 'Soak the pot for 10 min when the roots turn gray.',
    tip: 'After flowering, cut the stem above the 2nd node for a new bloom.',
    tags: ['Fragile'],
    sitterNote: 'Soak the pot 10 min if the roots are gray',
  },
  'fougere-boston': {
    name: 'Boston Fern',
    water: 'Keep the soil moist, never dry.',
    tip: 'A bright bathroom suits it perfectly.',
    tags: ['Partial shade'],
  },
  asplenium: {
    name: "Bird's Nest Fern",
    water: 'Soil slightly moist; water around the center, not into it.',
    tip: "Don't pour water into the center of the rosette: it would rot.",
  },
  alocasia: {
    name: 'Alocasia',
    water: 'When the top 2 cm are dry.',
    tip: 'It may lose its leaves in winter and regrow in spring: be patient.',
    tags: ['Fragile'],
  },
  spathiphyllum: {
    name: 'Peace Lily',
    water: 'When the surface is dry.',
    tip: 'It droops when thirsty and perks up a few hours after watering.',
  },
  chlorophytum: {
    name: 'Spider Plant',
    water: 'When the top 2 cm are dry.',
    tip: 'Its little hanging plantlets root in a glass of water: perfect for gifting.',
  },
  dracaena: {
    name: 'Dracaena',
    water: 'When half the pot is dry.',
    tip: 'Brown tips often come from chlorine: let the water sit overnight.',
  },
  areca: {
    name: 'Areca Palm',
    water: 'Soil slightly moist in spring and summer.',
    tip: 'Cut dry fronds at the base; mist it when the heating dries out the air.',
  },
  kentia: {
    name: 'Kentia Palm',
    water: 'When the top 3 cm are dry.',
    tip: 'An elegant palm that tolerates low-light rooms.',
  },
  hoya: {
    name: 'Hoya',
    water: 'When the soil is completely dry.',
    tip: "Don't cut stems that have flowered: the flowers come back in the same spot.",
  },
  anthurium: {
    name: 'Anthurium',
    water: 'When the top 2 cm are dry.',
    tip: 'A fertilizer for flowering plants makes it bloom longer.',
  },
  begonia: {
    name: 'Begonia Maculata',
    water: 'When the surface is dry, without wetting the leaves.',
    tip: "Don't mist its leaves: a tray of damp clay pebbles is enough.",
  },
  fittonia: {
    name: 'Fittonia',
    water: 'Keep the soil slightly moist.',
    tip: 'It collapses when thirsty and bounces back within an hour: a reliable signal.',
  },
  tradescantia: {
    name: 'Tradescantia',
    water: 'When the top 2 cm are dry.',
    tip: 'Its cuttings root in water within a few days; pinch it back for a bushier shape.',
  },
  lierre: {
    name: 'English Ivy',
    water: 'When the surface is dry.',
    tip: 'It likes cool spots: avoid the windowsill above a radiator.',
  },
  schefflera: {
    name: 'Schefflera',
    water: 'When the top 3 cm are dry.',
    tip: 'Trim the top so it branches out instead of growing as a single stem.',
  },
  yucca: {
    name: 'Yucca',
    water: 'When two-thirds of the soil is dry.',
    tip: 'It loves direct sun and can spend the summer outdoors.',
  },

  // ---------- Succulentes ----------
  aloe: {
    name: 'Aloe Vera',
    water: 'When the soil is completely dry.',
    tip: 'A terracotta pot and well-draining soil prevent rot.',
    tags: ['Bright light'],
  },
  cactus: {
    name: 'Cactus',
    water: 'Every 2 to 3 weeks in summer, barely at all in winter.',
    tip: 'A cool, dry winter encourages flowering in spring.',
    tags: ['Bright light'],
  },
  crassula: {
    name: 'Jade Plant',
    water: 'When the soil is dry all the way down.',
    tip: 'Wrinkled leaves mean thirst; soft, translucent ones mean too much water.',
  },
  echeveria: {
    name: 'Echeveria',
    water: 'When the soil is completely dry, without wetting the rosette.',
    tip: 'If it stretches and turns pale, it needs more light.',
  },
  haworthia: {
    name: 'Haworthia',
    water: 'When the soil is dry.',
    tip: "A small succulent that's happy at a window without direct sun.",
  },
  senecio: {
    name: 'String of Pearls',
    water: 'When the pearls start to wrinkle.',
    tip: "Water from the saucer so the stems don't rot at soil level.",
  },

  // ---------- Balcon ----------
  olivier: {
    name: 'Potted Olive Tree',
    water: 'When the top 5 cm of soil is dry, more often in summer.',
    tip: 'In a pot, protect its roots from frost with a frost cloth, or bring it indoors if the winter is harsh.',
  },
  citronnier: {
    name: 'Lemon Tree',
    water: 'As soon as the surface is dry, with soft water.',
    tip: 'Outdoors in summer, in a cool, bright room in winter.',
  },
  lavande: {
    name: 'Lavender',
    water: 'When the soil is dry, very little in winter.',
    tip: 'Prune it after flowering, without cutting into old wood.',
  },
  geranium: {
    name: 'Geranium',
    water: 'When the soil surface is dry.',
    tip: 'Remove faded flowers so it keeps blooming all summer.',
  },

  // ---------- Aromatiques ----------
  basilic: {
    name: 'Basil',
    water: 'Keep the soil moist; water in the morning, at the base.',
    tip: 'Pinch off flowers as soon as they appear: the leaves stay tender and fragrant.',
    tags: ['Bright light'],
  },
  persil: {
    name: 'Parsley',
    water: 'Moist soil, without overdoing it.',
    tip: 'Cut the outer stems at the base: the center keeps producing.',
  },
  ciboulette: {
    name: 'Chives',
    water: 'As soon as the surface dries out.',
    tip: 'Cut 3 cm above the soil: they grow back several times a season.',
  },
  menthe: {
    name: 'Mint',
    water: 'Keep the soil moist.',
    tip: 'Grow it alone in its pot: it quickly takes over its neighbors.',
  },
  thym: {
    name: 'Thyme',
    water: 'When the soil is thoroughly dry.',
    tip: 'Poor, well-draining soil makes it more fragrant. You can pick it all year round.',
  },
  romarin: {
    name: 'Rosemary',
    water: 'When the soil is thoroughly dry.',
    tip: 'Pick the young shoots: it branches out and stays compact.',
  },
  coriandre: {
    name: 'Cilantro',
    water: 'Moist soil, without overdoing it.',
    tip: 'It bolts quickly in hot weather: sow a little every 3 weeks.',
  },

  // ---------- Potager ----------
  tomate: {
    name: 'Tomato',
    water: 'At the base, regularly, without wetting the foliage.',
    tip: 'Every week, remove the suckers: the shoots that grow where the leaves meet the stem.',
  },
  'tomate-cerise': {
    name: 'Cherry Tomato',
    water: 'At the base, every 1 to 2 days in a pot in summer.',
    tip: 'The easiest one to grow in a pot on a sunny balcony; stake it as soon as you plant it.',
  },
  fraisier: {
    name: 'Strawberry',
    water: 'Moist soil; water at the base in the morning.',
    tip: 'Cut the runners for more strawberries, or keep them to grow new plants.',
  },
  laitue: {
    name: 'Lettuce',
    water: 'Keep the soil moist, especially in hot weather.',
    tip: 'Harvest leaf by leaf from the outside: the lettuce keeps growing.',
  },
  radis: {
    name: 'Radish',
    water: 'Regularly: a lack of water makes them spicy and hollow.',
    tip: 'Ready in 3 to 4 weeks: sow a row every 15 days.',
  },
  courgette: {
    name: 'Zucchini',
    water: 'Generously at the base, without wetting the leaves.',
    tip: 'Pick them young (15 to 20 cm): the plant will produce more.',
  },
  piment: {
    name: 'Chili Pepper',
    water: 'When the surface is dry; it prefers a little dryness to too much water.',
    tip: 'In a pot, it can spend the winter indoors and produce for several years.',
  },
  haricot: {
    name: 'Green Bean',
    water: 'Regularly once it starts flowering.',
    tip: 'Pick every 2 or 3 days, before the beans inside swell.',
  },
  concombre: {
    name: 'Cucumber',
    water: 'Often and at the base, with room-temperature water.',
    tip: 'Train it up a trellis: the fruit stays clean and straight.',
  },
};

export default species;
