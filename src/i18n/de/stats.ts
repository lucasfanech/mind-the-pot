// Verlauf-Bildschirm und Wochendiagramm der Pflege (de).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 Tag' : `${n} Tage`);
/** „Pflege“ ist nicht zählbar: „3-mal gepflegt“. */
const cared = (n: number) => (n === 0 ? 'Keine Pflege' : n === 1 ? 'Einmal gepflegt' : `${n}-mal gepflegt`);

export default {
  title: 'Verlauf',
  subtitle: 'Deine Pflege, ohne schlechtes Gewissen',
  empty: {
    title: 'Dein Verlauf beginnt mit der ersten Pflege',
    body: 'Jedes Gießen, Düngen oder Ernten landet hier mit Datum und Uhrzeit. Du siehst auch die Rhythmen, die die App für jede Pflanze lernt.',
  },
  last30: 'Pflege in den letzten 30 Tagen',
  sameAsBefore: 'Genauso viel wie in den 30 Tagen davor',
  vsBefore: (delta: number) => `${delta > 0 ? '+' : '−'}${Math.abs(delta)} im Vergleich zu den 30 Tagen davor`,
  tiles: {
    water: 'Gegossen',
    waterNote: 'letzte 30 Tage',
    saved: 'Gießen gespart',
    savedNote: 'Erde noch feucht',
    streak: 'Wochen am Stück',
    streakNote: 'mit mindestens einer Pflege',
    plants: 'Pflanzen',
    remindersNote: (n: number) => (n === 1 ? '1 aktive Erinnerung' : `${n} aktive Erinnerungen`),
  },
  perWeek: 'Pflege pro Woche',
  byType: 'Nach Pflegeart',
  days30: '30 Tage',
  rhythms: 'Gelernte Rhythmen',
  rhythmsEmpty: 'Die Gießrhythmen werden mit jedem Erde-Check genauer. Anpassungen erscheinen hier.',
  journal: 'Tagebuch',
  entries: (n: number) => (n === 1 ? '1 Eintrag' : `${n} Einträge`),
  all: 'Alle',
  deletedPlant: 'Gelöschte Pflanze',
  seeMore: (n: number) => `Mehr anzeigen (${n})`,
  snoozed: (n: number) => `Verschoben (+${days(n)})`,
  bars: {
    count: cared,
    thisWeek: 'diese Woche',
    weekOf: (date: string) => `Woche vom ${date}`,
    columnA11y: (date: string, n: number) => `Woche vom ${date}: ${cared(n)}`,
    axisThisWeek: 'Diese Woche',
  },
} satisfies Dict['stats'];
