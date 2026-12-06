// Nombres de meses y días, formatos de fecha y duración (es).
import type { Dict } from '../fr/index.ts';

const day = (n: number) => (n === 1 ? '1 día' : `${n} días`);

export default {
  months: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  monthsShort: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'],
  /** Domingo primero (orden de `Date.getDay()`). */
  weekdays: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
  /** Iniciales de las columnas del calendario, lunes primero (X = miércoles). */
  weekLetters: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
  /** « viernes, 4 de diciembre » (la mayúscula inicial se añade después) */
  long: (weekday: string, day: number, month: string) => `${weekday}, ${day} de ${month}`,
  /** « 24 dic » */
  short: (day: number, monthShort: string) => `${day} ${monthShort}`,
  /** « 12–20 dic » */
  rangeSameMonth: (from: number, to: number, monthShort: string) => `${from}–${to} ${monthShort}`,
  /** « diciembre 2026 » (también « dic 2026 ») */
  monthYear: (month: string, year: number) => `${month} ${year}`,
  today: 'Hoy',
  tomorrow: 'Mañana',
  yesterday: 'Ayer',
  inDays: (n: number) => `En ${day(n)}`,
  daysAgo: (n: number) => `Hace ${day(n)}`,
  /** Vencido hace n días, versión compacta: « -2 d ». */
  late: (n: number) => `-${n} d`,
  /** Ritmo o duración: « 7 días » */
  days: day,
  /** « 12 meses » */
  months_: (n: number) => (n === 1 ? '1 mes' : `${n} meses`),
} satisfies Dict['dates'];
