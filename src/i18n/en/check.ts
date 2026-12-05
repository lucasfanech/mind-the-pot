// Soil check and past care screens (en).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 day' : `${n} days`);
const inDays = (n: number) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`);
const ago = (n: number) => (n === 0 ? 'today' : n === 1 ? 'yesterday' : `${n} days ago`);

export default {
  noWaterTask: 'This plant has no watering reminder.',
  backToToday: 'Back to Today',
  lastWateredUnknown: 'Last watering unknown',
  wateredToday: 'Watered today',
  lastWateredAgo: (n: number) => `Last watered ${days(n)} ago`,
  soilQuestion: 'How does the soil feel 2 cm down?',
  guideA11y: 'Guide: how to tell if the soil is dry',
  guideLink: 'The guide',
  moist: {
    earlyAsPlanned: (n: number) => `Not due yet: if it's still moist, that's normal. Next check ${inDays(n)}, as planned.`,
    earlySooner: (n: number, planned: number) =>
      `Not due yet: if it's still moist, that's normal. We'll check again in ${days(n)} instead of ${planned}, without changing its rhythm.`,
    lengthen: (interval: string) =>
      `If it's still cool or moist, postpone: Mind the Pot will automatically stretch its interval to ${interval}.`,
    snooze: (n: number) => `If it's still cool or moist, postpone by ${days(n)}, guilt-free.`,
  },
  currentRhythm: (interval: string, seasonAdjusted: boolean) =>
    `Current rhythm: ${interval}${seasonAdjusted ? ' (adjusted for the season)' : ''}`,
  feedback: {
    watered: 'Watered',
    wateredNext: (n: number) => `Watered · next check ${inDays(n)}`,
    snoozedNewInterval: (n: number, interval: string) => `Next check in ${days(n)} · New interval: ${interval}`,
    snoozedSameInterval: (n: number, interval: string) => `Next check in ${days(n)} · Rhythm unchanged: ${interval}`,
  },
  water: "Dry, I'll water",
  moistEarly: (n: number) => `Still moist, check again in ${days(n)}`,
  moistSnooze: (n: number) => `Still moist, postpone (+${days(n)})`,
  otherDelay: 'Other delay',
  delayTitle: 'Postpone by how long?',
  delayDays: days,

  pastTitle: 'Log past care',
  pastIntro: 'Watered it yesterday? Log it here to keep its rhythm accurate.',
  addPlantFirst: 'Add a plant first.',
  plant: 'Plant',
  care: 'Care',
  when: 'When?',
  daysElapsed: 'Days ago',
  whatTime: 'What time? (optional)',
  careHour: 'Time of care',
  unknownHour: 'Unknown',
  /** 12-hour clock: "8 AM", "2 PM". */
  hour: (hour: string) => {
    const h = Number(hour);
    return `${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`;
  },
  minutes: 'Minutes',
  note: 'Note (optional)',
  notePlaceholder: 'E.g. watered by the neighbor',
  savePast: 'Save past care',
  pastSaved: (done: string, n: number, time?: string) =>
    `${done} · ${ago(n)}${time ? ` at ${time}` : ''} · rhythm recalculated`,
} satisfies Dict['check'];
