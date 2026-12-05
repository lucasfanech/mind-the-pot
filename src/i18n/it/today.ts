// Schermata Oggi, consigli e avvisi delle cure (it).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 giorno' : `${n} giorni`);
const inDays = (n: number) => (n === 1 ? 'domani' : `tra ${n} giorni`);
const adjusted = (interval?: string) => (interval ? ` (ritmo regolato a ${interval})` : '');

export default {
  title: 'Oggi',
  addPlant: 'Aggiungi una pianta',
  checkNow: 'Da controllare ora',
  plantCount: (n: number) => (n === 1 ? '1 pianta' : `${n} piante`),
  overdue: "Un po' in ritardo",
  upcoming: 'In arrivo questa settimana',
  pastCare: '+ Cura dimenticata',
  nothingUpcoming: 'Niente in programma nei prossimi 7 giorni.',
  seeMore: (n: number) => (n === 1 ? 'Vedi un altro nel calendario' : `Vedi altri ${n} nel calendario`),
  hero: {
    todo: 'Da fare',
    stillMoist: 'Ancora umida',
    snooze: 'Rimanda',
    dryWatered: 'Asciutta, annaffiata',
    done: 'Fatto',
  },
  plannedAgo: (n: number) => (n === 1 ? 'Prevista ieri' : `Prevista ${n} giorni fa`),
  rhythm: (interval: string) => `Ogni ${interval}`,
  hints: {
    water: 'Controlla i primi 2 cm di terra: se è asciutta al tatto, annaffia delicatamente.',
    mist: "Nebulizza le foglie al mattino, con acqua a temperatura ambiente.",
    fertilize: "Aggiungi il concime all'acqua dell'annaffiatura, a mezza dose se hai dubbi.",
    rotate: 'Ruota il vaso di un quarto di giro perché la pianta cresca dritta.',
    prune: 'Togli le foglie secche o rovinate con forbici pulite.',
    repot: 'Passa a un vaso più grande di 2-3 cm, con terriccio fresco.',
    harvest: 'Raccogli ciò che è maturo, meglio al mattino: la pianta continua a produrre.',
  },
  actions: {
    water: 'Controllare la terra',
    mist: 'Nebulizzare',
    fertilize: 'Concime',
    rotate: 'Ruotare il vaso',
    prune: 'Potare',
    repot: 'Rinvasare',
    harvest: 'Raccogliere',
  },
  toast: {
    done: 'Cura registrata · Ritmo invariato',
    doneNext: (done: string, n: number) => `${done} · prossimo promemoria ${inDays(n)}`,
    snoozedWater: (n: number, interval?: string) =>
      `Capito, lasciamo respirare la terra. Prossimo controllo ${inDays(n)}${adjusted(interval)}.`,
    snoozed: (n: number, interval?: string) => `Rimandato di ${days(n)}${adjusted(interval)}.`,
  },
} satisfies Dict['today'];
