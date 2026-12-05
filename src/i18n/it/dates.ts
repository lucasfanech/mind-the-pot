// Nomi di mesi e giorni, formati di data e durata (it).
import type { Dict } from '../fr/index.ts';

const day = (n: number) => (n === 1 ? '1 giorno' : `${n} giorni`);

export default {
  months: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
  monthsShort: ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'],
  /** Domenica per prima (ordine di `Date.getDay()`). */
  weekdays: ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'],
  /** Iniziali delle colonne del calendario, lunedì per primo. */
  weekLetters: ['L', 'M', 'M', 'G', 'V', 'S', 'D'],
  /** « venerdì 4 dicembre » (la maiuscola iniziale viene aggiunta dopo) */
  long: (weekday: string, day: number, month: string) => `${weekday} ${day} ${month}`,
  /** « 24 dic » */
  short: (day: number, monthShort: string) => `${day} ${monthShort}`,
  /** « 12–20 dic » */
  rangeSameMonth: (from: number, to: number, monthShort: string) => `${from}–${to} ${monthShort}`,
  /** « dicembre 2026 » */
  monthYear: (month: string, year: number) => `${month} ${year}`,
  today: 'Oggi',
  tomorrow: 'Domani',
  yesterday: 'Ieri',
  inDays: (n: number) => `Tra ${day(n)}`,
  daysAgo: (n: number) => `${day(n)} fa`,
  /** Scadenza superata da n giorni, versione compatta: « -2 g ». */
  late: (n: number) => `-${n} g`,
  /** Ritmo o durata: « 7 giorni » */
  days: day,
  /** « 12 mesi » */
  months_: (n: number) => (n === 1 ? '1 mese' : `${n} mesi`),
} satisfies Dict['dates'];
