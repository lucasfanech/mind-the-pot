// Dates "jour" locales au format YYYY-MM-DD : pas de fuseau horaire, pas de surprise à minuit.
export type DayKey = string;

const MONTHS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];
const MONTHS_SHORT = [
  'janv', 'févr', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc',
];
const WEEKDAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

const pad = (n: number) => String(n).padStart(2, '0');
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function toKey(d: Date): DayKey {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayKey(now: Date = new Date()): DayKey {
  return toKey(now);
}

export function fromKey(key: DayKey): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key: DayKey, days: number): DayKey {
  const d = fromKey(key);
  d.setDate(d.getDate() + days);
  return toKey(d);
}

/** Nombre de jours de `from` à `to` (positif si `to` est après `from`). */
export function diffDays(from: DayKey, to: DayKey): number {
  const [y1, m1, d1] = from.split('-').map(Number);
  const [y2, m2, d2] = to.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86_400_000);
}

export function monthOf(key: DayKey): number {
  return Number(key.split('-')[1]) - 1;
}

/** "Vendredi 4 décembre" */
export function formatLong(key: DayKey): string {
  const d = fromKey(key);
  return `${cap(WEEKDAYS[d.getDay()])} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

/** "24 nov" */
export function formatShort(key: DayKey): string {
  const d = fromKey(key);
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`;
}

/** "12–20 déc" ou "28 déc – 3 janv" */
export function formatRange(start: DayKey, end: DayKey): string {
  const a = fromKey(start);
  const b = fromKey(end);
  if (a.getMonth() === b.getMonth()) {
    return `${a.getDate()}–${b.getDate()} ${MONTHS_SHORT[b.getMonth()]}`;
  }
  return `${formatShort(start)} – ${formatShort(end)}`;
}

/** "Décembre 2026" */
export function formatMonthYear(year: number, month: number): string {
  return `${cap(MONTHS[month])} ${year}`;
}

/** "Déc 2026" */
export function formatMonthShortYear(key: DayKey): string {
  const d = fromKey(key);
  return `${cap(MONTHS_SHORT[d.getMonth()])} ${d.getFullYear()}`;
}

/** "Aujourd'hui", "Demain", "Dans 3 j", "Hier", "Il y a 2 j" */
export function formatRelative(key: DayKey, today: DayKey): string {
  const n = diffDays(today, key);
  if (n === 0) return "Aujourd'hui";
  if (n === 1) return 'Demain';
  if (n === -1) return 'Hier';
  if (n > 0) return `Dans ${n} j`;
  return `Il y a ${-n} j`;
}

/** Libellé compact pour une échéance : "Aujourd'hui", "-2 j", "Dans 4 j" */
export function formatDue(key: DayKey, today: DayKey): string {
  const n = diffDays(today, key);
  if (n === 0) return "Aujourd'hui";
  if (n < 0) return `${n} j`;
  if (n === 1) return 'Demain';
  return `Dans ${n} j`;
}

/** "7 j", "12 mois" pour les rythmes */
export function formatInterval(days: number): string {
  if (days >= 60 && days % 30 <= 5) return `${Math.round(days / 30)} mois`;
  if (days >= 360) return `${Math.round(days / 30)} mois`;
  return `${days} j`;
}

export function formatTime(hour: number, minute: number): string {
  return `${pad(hour)}:${pad(minute)}`;
}

/** Heure locale "HH:MM" d'un horodatage ISO. */
export function timeOfIso(iso: string): string {
  const d = new Date(iso);
  return formatTime(d.getHours(), d.getMinutes());
}

/** Lundi = 0 … Dimanche = 6 */
export function weekdayMondayFirst(key: DayKey): number {
  return (fromKey(key).getDay() + 6) % 7;
}

export function startOfWeek(key: DayKey): DayKey {
  return addDays(key, -weekdayMondayFirst(key));
}
