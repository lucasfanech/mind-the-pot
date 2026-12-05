import type { Dict } from '../fr/index.ts';

export default {
  monstera: {
    location: 'Ostfenster',
    notes: 'Mag es, wenn die oberen 2 Zentimeter antrocknen. Kokosstab seit September.',
    sitterNote: '1 Glas Wasser, wenn die Erde trocken ist',
  },
  ficusLyrata: {
    location: 'Neben dem Sofa',
    sitterNote: 'Nicht umstellen · 1 Glas Wasser, wenn die Erde trocken ist',
  },
  calathea: { sitterNote: 'Blätter besprühen · gefiltertes Wasser' },
  pothos: { sitterNote: 'Gießen, wenn die Blätter schlaff werden' },
  pilea: { sitterNote: 'Ein halbes Glas, wenn die Erde trocken ist' },
  zamioculcas: { sitterNote: 'Kein Wasser, außer die Erde ist sehr trocken' },
  sansevieria: { sitterNote: 'Kein Wasser, solange ich weg bin' },
  orchid: { sitterNote: 'Topf 10 Min. tauchen, wenn die Wurzeln grau sind' },
} satisfies Dict['sample'];
