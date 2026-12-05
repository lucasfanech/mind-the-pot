// Monats- und Tagesnamen, Datums- und Dauerformate (de).
import type { Dict } from '../fr/index.ts';

export default {
  months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  monthsShort: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'],
  /** Sonntag zuerst (Reihenfolge von `Date.getDay()`). */
  weekdays: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  /** Spaltenkürzel des Kalenders, Montag zuerst. */
  weekLetters: ['M', 'D', 'M', 'D', 'F', 'S', 'S'],
  /** „Freitag, 4. Dezember“ */
  long: (weekday: string, day: number, month: string) => `${weekday}, ${day}. ${month}`,
  /** „24. Dez.“ */
  short: (day: number, monthShort: string) => `${day}. ${monthShort}`,
  /** „12.–20. Dez.“ */
  rangeSameMonth: (from: number, to: number, monthShort: string) => `${from}.–${to}. ${monthShort}`,
  /** „Dezember 2026“ */
  monthYear: (month: string, year: number) => `${month} ${year}`,
  today: 'Heute',
  tomorrow: 'Morgen',
  yesterday: 'Gestern',
  inDays: (n: number) => (n === 1 ? 'In 1 Tag' : `In ${n} Tagen`),
  daysAgo: (n: number) => (n === 1 ? 'Vor 1 Tag' : `Vor ${n} Tagen`),
  /** Um n Tage überfällig, kompakt: „-2 Tg.“ */
  late: (n: number) => `-${n} Tg.`,
  /** Rhythmus oder Dauer (Nominativ/Akkusativ): „7 Tage“ */
  days: (n: number) => (n === 1 ? '1 Tag' : `${n} Tage`),
  /** „12 Monate“ */
  months_: (n: number) => (n === 1 ? '1 Monat' : `${n} Monate`),
} satisfies Dict['dates'];
