// Schermata Storico e grafico delle cure per settimana (it).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 giorno' : `${n} giorni`);
const cares = (n: number) => (n === 1 ? '1 cura' : `${n} cure`);

export default {
  title: 'Storico',
  subtitle: 'Le tue cure, senza sensi di colpa',
  empty: {
    title: 'Il tuo storico inizia dalla prima cura',
    body: "Ogni annaffiatura, concimazione o raccolta finisce qui con data e ora. Vedrai anche i ritmi che l'app impara per ogni pianta.",
  },
  last30: 'Cure negli ultimi 30 giorni',
  sameAsBefore: 'Come nei 30 giorni precedenti',
  vsBefore: (delta: number) => `${delta > 0 ? '+' : '−'}${Math.abs(delta)} rispetto ai 30 giorni precedenti`,
  tiles: {
    water: 'Annaffiature',
    waterNote: 'ultimi 30 giorni',
    saved: 'Annaffiature evitate',
    savedNote: 'terra ancora umida',
    streak: 'Settimane di fila',
    streakNote: 'con almeno una cura',
    plants: 'Piante seguite',
    remindersNote: (n: number) => (n === 1 ? '1 promemoria attivo' : `${n} promemoria attivi`),
  },
  perWeek: 'Cure per settimana',
  byType: 'Per tipo di cura',
  days30: '30 giorni',
  rhythms: 'Ritmi appresi',
  rhythmsEmpty: 'I ritmi di annaffiatura si affinano a ogni controllo della terra. Gli aggiustamenti compariranno qui.',
  journal: 'Diario',
  entries: (n: number) => (n === 1 ? '1 voce' : `${n} voci`),
  all: 'Tutti',
  deletedPlant: 'Pianta eliminata',
  seeMore: (n: number) => `Mostra altro (${n})`,
  snoozed: (n: number) => `Rimandato (+${days(n)})`,
  bars: {
    count: cares,
    thisWeek: 'questa settimana',
    weekOf: (date: string) => `settimana del ${date}`,
    columnA11y: (date: string, n: number) => `Settimana del ${date}: ${cares(n)}`,
    axisThisWeek: 'Questa settimana',
  },
} satisfies Dict['stats'];
