import type { Dict } from '../fr/index.ts';

export default {
  title: 'Catalogo',
  intro: (count: number) =>
    `${count} schede di cura: luce, annaffiatura, tossicità per gli animali e il calendario dell'orto. Tutto funziona offline.`,
  introOnline: 'Da 3 lettere in su, la ricerca copre anche 400.000 specie online.',
  searchPlaceholder: 'Monstera, basilico, pomodoro…',
  searchLabel: 'Cerca nel catalogo',
  allCategories: 'Tutte',
  noResultOffline: (query: string) =>
    `Nessuna scheda per «${query}». Puoi comunque aggiungere la tua pianta con il suo nome e sceglierne i ritmi.`,
  noResult: (query: string) => `Nessuna scheda del catalogo per «${query}».`,
  allSpecies: 'Tutte le specie',
  owned: "Ce l'hai",

  notFound: 'Questa scheda non esiste.',
  backToCatalogue: 'Torna al catalogo',
  inYourPlants: 'Tra le tue piante',
  waterStart: (interval: string) => `Punto di partenza: ogni ${interval}, poi si adatta a ciò che osservi.`,
  calendar: 'Calendario',
  startingRhythms: 'Ritmi di partenza',
  trefleSource:
    'Scheda stimata dai dati botanici di Trefle (trefle.io, licenza CC BY 4.0) e dalle schede del catalogo. Foto: fonte indicata su Trefle.',
  addAnother: "Aggiungine un'altra",
  addToPlants: 'Aggiungi alle mie piante',

  facts: {
    light: 'Luce',
    humidity: 'Umidità',
    pets: 'Animali',
    care: 'Cura',
  },
  pet: {
    unknown: 'Non indicato',
    safe: 'Sicura',
    toxic: 'Tossica',
  },
  petNote: (label: string) => `${label} · indicazione generale: in caso di dubbio o ingestione, chiedi al tuo veterinario.`,
  sow: 'Semina / trapianto',
  bloom: 'Fioritura',
  harvest: 'Raccolta',
  monthLetters: ['G', 'F', 'M', 'A', 'M', 'G', 'L', 'A', 'S', 'O', 'N', 'D'],

  errors: {
    offline: 'Nessuna connessione: sono disponibili solo le schede del catalogo.',
    quota: 'Troppe ricerche tutte insieme. Riprova tra un minuto.',
    auth: 'La ricerca online non è configurata correttamente (token Trefle rifiutato).',
    server: 'Il database Trefle non risponde al momento.',
  },
  searching: 'Ricerca tra 400.000 specie…',
  noOtherSpecies: (query: string) => `Nessun'altra specie trovata per «${query}».`,
  trefleCredit: 'Dati botanici: Trefle (trefle.io), licenza CC BY 4.0',
  fullSheet: 'Scheda completa',

  guidesTitle: 'Guide passo passo',
  guideMeta: (steps: number, minutes: number) => `${steps} ${steps === 1 ? 'passaggio' : 'passaggi'} · ${minutes} min`,
} satisfies Dict['catalogue'];
