import type { Dict } from '../fr/index.ts';

export default {
  title: 'Catálogo',
  intro: (count: number) =>
    `${count} fichas de cuidado: luz, rega, toxicidade para pets e o calendário da horta. Tudo funciona offline.`,
  introOnline: 'A partir de 3 letras, a busca também cobre 400 mil espécies online.',
  searchPlaceholder: 'Monstera, manjericão, tomate…',
  searchLabel: 'Buscar no catálogo',
  allCategories: 'Todas',
  noResultOffline: (query: string) =>
    `Nenhuma ficha para "${query}". Você ainda pode adicionar sua planta pelo nome e escolher os ritmos dela.`,
  noResult: (query: string) => `Nenhuma ficha do catálogo para "${query}".`,
  allSpecies: 'Todas as espécies',
  owned: 'Você tem',

  notFound: 'Esta ficha não existe.',
  backToCatalogue: 'Voltar ao catálogo',
  inYourPlants: 'Nas suas plantas',
  waterStart: (interval: string) => `Ponto de partida: a cada ${interval}, depois ajustado ao que você observar.`,
  calendar: 'Calendário',
  startingRhythms: 'Ritmos iniciais',
  trefleSource:
    'Ficha estimada a partir dos dados botânicos do Trefle (trefle.io, licença CC BY 4.0) e das fichas do catálogo. Foto: fonte indicada no Trefle.',
  addAnother: 'Adicionar outra',
  addToPlants: 'Adicionar às minhas plantas',

  facts: {
    light: 'Luz',
    humidity: 'Umidade',
    pets: 'Pets',
    care: 'Cuidado',
  },
  pet: {
    unknown: 'Sem informação',
    safe: 'Sem risco',
    toxic: 'Tóxica',
  },
  petNote: (label: string) => `${label} · orientação geral: em caso de dúvida ou ingestão, consulte seu veterinário.`,
  sow: 'Semeadura / plantio',
  bloom: 'Floração',
  harvest: 'Colheita',
  monthLetters: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],

  errors: {
    offline: 'Sem conexão: só as fichas do catálogo estão disponíveis.',
    quota: 'Muitas buscas de uma vez. Tente de novo em um minuto.',
    auth: 'A busca online está mal configurada (token do Trefle recusado).',
    server: 'O banco de dados do Trefle não está respondendo agora.',
  },
  searching: 'Buscando entre 400 mil espécies…',
  noOtherSpecies: (query: string) => `Nenhuma outra espécie encontrada para "${query}".`,
  trefleCredit: 'Dados botânicos: Trefle (trefle.io), licença CC BY 4.0',
  fullSheet: 'Ficha completa',

  guidesTitle: 'Guias passo a passo',
  guideMeta: (steps: number, minutes: number) => `${steps} ${steps === 1 ? 'etapa' : 'etapas'} · ${minutes} min`,
} satisfies Dict['catalogue'];
