import type { Dict } from '../fr/index.ts';

export default {
  title: 'Catalog',
  intro: (count: number) =>
    `${count} care sheets: light, watering, pet safety and the vegetable garden calendar. Everything works offline.`,
  introOnline: 'Type 3 letters or more to also search 400,000 species online.',
  searchPlaceholder: 'Monstera, basil, tomato…',
  searchLabel: 'Search the catalog',
  allCategories: 'All',
  noResultOffline: (query: string) =>
    `No care sheet for "${query}". You can still add your plant by name and set its own schedule.`,
  noResult: (query: string) => `No catalog sheet for "${query}".`,
  allSpecies: 'All species',
  owned: 'You have it',

  notFound: "This care sheet doesn't exist.",
  backToCatalogue: 'Back to catalog',
  inYourPlants: 'In your plants',
  waterStart: (interval: string) => `Starting point: every ${interval}, then adjusted to what you notice.`,
  calendar: 'Calendar',
  startingRhythms: 'Starting schedule',
  trefleSource:
    'Care sheet estimated from Trefle botanical data (trefle.io, CC BY 4.0 license) and the catalog sheets. Photo: source shown on Trefle.',
  addAnother: 'Add another one',
  addToPlants: 'Add to my plants',

  facts: {
    light: 'Light',
    humidity: 'Humidity',
    pets: 'Pets',
    care: 'Care',
  },
  pet: {
    unknown: 'Unknown',
    safe: 'Safe',
    toxic: 'Toxic',
  },
  petNote: (label: string) => `${label} · general guidance: if in doubt or if eaten, ask your vet.`,
  sow: 'Sowing / planting',
  bloom: 'Flowering',
  harvest: 'Harvest',
  monthLetters: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],

  errors: {
    offline: 'No connection: only catalog sheets are available.',
    quota: 'Lots of searches at once. Try again in a minute.',
    auth: 'Online search is misconfigured (Trefle token rejected).',
    server: "The Trefle database isn't responding right now.",
  },
  searching: 'Searching 400,000 species…',
  noOtherSpecies: (query: string) => `No other species found for "${query}".`,
  trefleCredit: 'Botanical data: Trefle (trefle.io), CC BY 4.0 license',
  fullSheet: 'Full sheet',

  guidesTitle: 'Step-by-step guides',
  guideMeta: (steps: number, minutes: number) => `${steps} step${steps === 1 ? '' : 's'} · ${minutes} min`,
} satisfies Dict['catalogue'];
