// Kalender-Bildschirm (de).
import type { Dict } from '../fr/index.ts';

const tasks = (n: number) => (n === 1 ? '1 Aufgabe' : `${n} Aufgaben`);

export default {
  title: 'Kalender',
  month: 'Monat',
  week: 'Woche',
  prevMonth: 'Vorheriger Monat',
  nextMonth: 'Nächster Monat',
  prevWeek: 'Vorherige Woche',
  nextWeek: 'Nächste Woche',
  /** `date`: langes Datum des Montags („Montag, 30. November“), Groß-/Kleinschreibung bleibt. */
  weekOf: (date: string) => `Woche ab ${date}`,
  status: {
    todo: 'Offen',
    overdue: 'Überfällig',
    postponed: 'Verschoben',
    done: 'Erledigt',
  },
  legendOverdue: 'Überfällig',
  dayA11y: (date: string, n: number) => (n > 0 ? `${date}, ${tasks(n)}` : date),
  dayTitle: (date: string, n: number) => `${date} · ${tasks(n)}`,
  nothingPlanned: (date: string) => `${date} · nichts geplant`,
  calmDay: 'Ruhiger Tag: nichts geplant.',
} satisfies Dict['calendar'];
