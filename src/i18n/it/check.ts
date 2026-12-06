// Controllo della terra e cura dimenticata (it).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 giorno' : `${n} giorni`);
const inDays = (n: number) => (n === 0 ? 'oggi' : n === 1 ? 'domani' : `tra ${n} giorni`);
const ago = (n: number) => (n === 0 ? 'oggi' : n === 1 ? 'ieri' : `${n} giorni fa`);
const early = 'Non ancora prevista: se è ancora umida, è normale.';

export default {
  noWaterTask: 'Questa pianta non ha un promemoria di annaffiatura.',
  backToToday: 'Torna a Oggi',
  lastWateredUnknown: 'Ultima annaffiatura sconosciuta',
  wateredToday: 'Annaffiata oggi',
  lastWateredAgo: (n: number) => `Ultima annaffiatura ${days(n)} fa`,
  soilQuestion: "Com'è la terra a 2 cm?",
  guideA11y: 'Guida: capire se la terra è asciutta',
  guideLink: 'La guida',
  moist: {
    earlyAsPlanned: (n: number) => `${early} Prossimo controllo ${inDays(n)}, come previsto.`,
    earlySooner: (n: number, planned: number) =>
      `${early} Ricontrolleremo tra ${days(n)} invece di ${planned}, senza cambiare il suo ritmo.`,
    lengthen: (interval: string) =>
      `Se è ancora fresca o umida, rimanda: Mind the Pot allungherà automaticamente il suo intervallo a ${interval}.`,
    snooze: (n: number) => `Se è ancora fresca o umida, rimanda di ${days(n)} senza sensi di colpa.`,
  },
  currentRhythm: (interval: string, seasonAdjusted: boolean) =>
    `Ritmo attuale: ${interval}${seasonAdjusted ? ' (regolato per la stagione)' : ''}`,
  feedback: {
    watered: 'Annaffiata',
    wateredNext: (n: number) => `Annaffiata · prossimo controllo ${inDays(n)}`,
    snoozedNewInterval: (n: number, interval: string) => `Prossimo controllo tra ${days(n)} · Nuovo intervallo: ${interval}`,
    snoozedSameInterval: (n: number, interval: string) => `Prossimo controllo tra ${days(n)} · Ritmo invariato: ${interval}`,
  },
  water: 'Asciutta, annaffio',
  moistEarly: (n: number) => `Ancora umida, ricontrolla tra ${days(n)}`,
  moistSnooze: (n: number) => `Ancora umida, rimanda (+${days(n)})`,
  otherDelay: 'Altro rinvio',
  delayTitle: 'Rimandare di quanto?',
  delayDays: days,

  pastTitle: 'Cura dimenticata',
  pastIntro: "L'hai annaffiata ieri? Registralo qui per mantenere giusto il suo ritmo.",
  addPlantFirst: 'Aggiungi prima una pianta.',
  plant: 'Pianta',
  care: 'Cura',
  when: 'Quando?',
  daysElapsed: 'Giorni trascorsi',
  whatTime: 'A che ora? (facoltativo)',
  careHour: 'Ora della cura',
  unknownHour: 'Sconosciuta',
  hour: (hour: string) => `ore ${hour}`,
  minutes: 'Minuti',
  note: 'Nota (facoltativa)',
  notePlaceholder: 'Es. annaffiata dalla vicina',
  savePast: 'Registra una cura passata',
  pastSaved: (done: string, n: number, time?: string) =>
    `${done} · ${ago(n)}${time ? ` alle ${time}` : ''} · ritmo ricalcolato`,
} satisfies Dict['check'];
