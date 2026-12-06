// Month and day names, date and duration formats (en).
import type { Dict } from '../fr/index.ts';

const day = (n: number) => (n === 1 ? '1 day' : `${n} days`);

export default {
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  /** Sunday first (order of `Date.getDay()`). */
  weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  /** Calendar column initials, Monday first. */
  weekLetters: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  /** "Friday, December 4" */
  long: (weekday: string, day: number, month: string) => `${weekday}, ${month} ${day}`,
  /** "Dec 24" */
  short: (day: number, monthShort: string) => `${monthShort} ${day}`,
  /** "Dec 12–20" */
  rangeSameMonth: (from: number, to: number, monthShort: string) => `${monthShort} ${from}–${to}`,
  /** "December 2026" */
  monthYear: (month: string, year: number) => `${month} ${year}`,
  today: 'Today',
  tomorrow: 'Tomorrow',
  yesterday: 'Yesterday',
  inDays: (n: number) => `In ${day(n)}`,
  daysAgo: (n: number) => `${day(n)} ago`,
  /** Overdue by n days, compact: "-2d". */
  late: (n: number) => `-${n}d`,
  /** Rhythm or duration: "7 days" */
  days: day,
  /** "12 months" */
  months_: (n: number) => (n === 1 ? '1 month' : `${n} months`),
} satisfies Dict['dates'];
