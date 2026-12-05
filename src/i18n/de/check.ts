// Erde prüfen und vergessene Pflege (de).
import type { Dict } from '../fr/index.ts';

/** Akkusativ: „um 3 Tage“. */
const days = (n: number) => (n === 1 ? '1 Tag' : `${n} Tage`);
/** Dativ: „in 3 Tagen“, „vor 3 Tagen“. */
const daysDat = (n: number) => (n === 1 ? '1 Tag' : `${n} Tagen`);
const inDays = (n: number) => (n === 0 ? 'heute' : n === 1 ? 'morgen' : `in ${n} Tagen`);
const ago = (n: number) => (n === 0 ? 'heute' : n === 1 ? 'gestern' : `vor ${n} Tagen`);
const early = 'Noch nicht fällig: Ist die Erde noch feucht, ist das normal.';

export default {
  noWaterTask: 'Für diese Pflanze gibt es keine Gieß-Erinnerung.',
  backToToday: 'Zurück zu Heute',
  lastWateredUnknown: 'Zuletzt gegossen: unbekannt',
  wateredToday: 'Heute gegossen',
  lastWateredAgo: (n: number) => `Zuletzt gegossen vor ${daysDat(n)}`,
  soilQuestion: 'Wie fühlt sich die Erde in 2 cm Tiefe an?',
  guideA11y: 'Anleitung: Erkennen, ob die Erde trocken ist',
  guideLink: 'Zur Anleitung',
  moist: {
    earlyAsPlanned: (n: number) => `${early} Nächster Check ${inDays(n)}, wie geplant.`,
    earlySooner: (n: number, planned: number) =>
      `${early} Wir prüfen in ${daysDat(n)} statt in ${planned} erneut, ohne den Rhythmus zu ändern.`,
    lengthen: (interval: string) =>
      `Ist sie noch kühl oder feucht, verschieb: Mind the Pot verlängert das Intervall automatisch auf ${interval}.`,
    snooze: (n: number) => `Ist sie noch kühl oder feucht, verschieb um ${days(n)} – ganz ohne schlechtes Gewissen.`,
  },
  currentRhythm: (interval: string, seasonAdjusted: boolean) =>
    `Aktueller Rhythmus: ${interval}${seasonAdjusted ? ' (an die Jahreszeit angepasst)' : ''}`,
  feedback: {
    watered: 'Gegossen',
    wateredNext: (n: number) => `Gegossen · nächster Check ${inDays(n)}`,
    snoozedNewInterval: (n: number, interval: string) => `Nächster Check in ${daysDat(n)} · Neues Intervall: ${interval}`,
    snoozedSameInterval: (n: number, interval: string) => `Nächster Check in ${daysDat(n)} · Rhythmus unverändert: ${interval}`,
  },
  water: 'Trocken, ich gieße',
  moistEarly: (n: number) => `Noch feucht, in ${daysDat(n)} wieder prüfen`,
  moistSnooze: (n: number) => `Noch feucht, verschieben (+${days(n)})`,
  otherDelay: 'Anderer Zeitraum',
  delayTitle: 'Um wie lange verschieben?',
  delayDays: days,

  pastTitle: 'Vergessene Pflege',
  pastIntro: 'Gestern gegossen? Trag es hier ein, damit der Rhythmus stimmt.',
  addPlantFirst: 'Füge zuerst eine Pflanze hinzu.',
  plant: 'Pflanze',
  care: 'Pflege',
  when: 'Wann?',
  daysElapsed: 'Vergangene Tage',
  whatTime: 'Um wie viel Uhr? (optional)',
  careHour: 'Uhrzeit der Pflege',
  unknownHour: 'Unbekannt',
  hour: (hour: string) => `${hour} Uhr`,
  minutes: 'Minuten',
  note: 'Notiz (optional)',
  notePlaceholder: 'z. B. von der Nachbarin gegossen',
  savePast: 'Vergangene Pflege speichern',
  pastSaved: (done: string, n: number, time?: string) =>
    `${done} · ${ago(n)}${time ? ` um ${time}` : ''} · Rhythmus neu berechnet`,
} satisfies Dict['check'];
