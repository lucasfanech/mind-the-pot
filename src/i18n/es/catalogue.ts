import type { Dict } from '../fr/index.ts';

export default {
  title: 'Catálogo',
  intro: (count: number) =>
    `${count} fichas de cuidado: luz, riego, toxicidad para mascotas y el calendario del huerto. Todo funciona sin conexión.`,
  introOnline: 'A partir de 3 letras, la búsqueda abarca también 400 000 especies en línea.',
  searchPlaceholder: 'Monstera, albahaca, tomate…',
  searchLabel: 'Buscar en el catálogo',
  allCategories: 'Todas',
  noResultOffline: (query: string) =>
    `No hay ficha para «${query}». Aun así puedes añadir tu planta con su nombre y elegir su ritmo de cuidados.`,
  noResult: (query: string) => `No hay ficha del catálogo para «${query}».`,
  allSpecies: 'Todas las especies',
  owned: 'La tienes',

  notFound: 'Esta ficha no existe.',
  backToCatalogue: 'Volver al catálogo',
  inYourPlants: 'En tus plantas',
  waterStart: (interval: string) => `Punto de partida: cada ${interval}, luego se ajusta según lo que observes.`,
  calendar: 'Calendario',
  startingRhythms: 'Ritmos iniciales',
  trefleSource:
    'Ficha estimada a partir de los datos botánicos de Trefle (trefle.io, licencia CC BY 4.0) y de las fichas del catálogo. Foto: fuente indicada en Trefle.',
  addAnother: 'Añadir otra',
  addToPlants: 'Añadir a mis plantas',

  facts: {
    light: 'Luz',
    humidity: 'Humedad',
    pets: 'Mascotas',
    care: 'Cuidado',
  },
  pet: {
    unknown: 'Sin datos',
    safe: 'Sin riesgo',
    toxic: 'Tóxica',
  },
  petNote: (label: string) => `${label} · indicación general: ante la duda o si la ingiere, consulta a tu veterinario.`,
  sow: 'Siembra / plantación',
  bloom: 'Floración',
  harvest: 'Cosecha',
  monthLetters: ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],

  errors: {
    offline: 'Sin conexión: solo están disponibles las fichas del catálogo.',
    quota: 'Muchas búsquedas a la vez. Vuelve a intentarlo en un minuto.',
    auth: 'La búsqueda en línea está mal configurada (token de Trefle rechazado).',
    server: 'La base de datos de Trefle no responde por ahora.',
  },
  searching: 'Buscando entre 400 000 especies…',
  noOtherSpecies: (query: string) => `No se encontró ninguna otra especie para «${query}».`,
  trefleCredit: 'Datos botánicos: Trefle (trefle.io), licencia CC BY 4.0',
  fullSheet: 'Ficha completa',

  guidesTitle: 'Guías paso a paso',
  guideMeta: (steps: number, minutes: number) => `${steps} paso${steps === 1 ? '' : 's'} · ${minutes} min`,
} satisfies Dict['catalogue'];
