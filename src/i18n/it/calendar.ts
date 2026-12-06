// Schermata Calendario (it).
import type { Dict } from '../fr/index.ts';

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const cares = (n: number) => (n === 1 ? '1 cura' : `${n} cure`);

export default {
  title: 'Calendario',
  month: 'Mese',
  week: 'Sett.',
  prevMonth: 'Mese precedente',
  nextMonth: 'Mese successivo',
  prevWeek: 'Settimana precedente',
  nextWeek: 'Settimana successiva',
  /** `date`: data lunga del lunedì, con iniziale maiuscola ("Lunedì 30 novembre"). */
  weekOf: (date: string) => `Settimana da ${lowerFirst(date)}`,
  status: {
    todo: 'Da fare',
    overdue: 'In ritardo',
    postponed: 'Rimandato',
    done: 'Fatto',
  },
  legendOverdue: 'Ritardo',
  dayA11y: (date: string, n: number) => (n > 0 ? `${date}, ${cares(n)}` : date),
  dayTitle: (date: string, n: number) => `${date} · ${cares(n)}`,
  nothingPlanned: (date: string) => `${date} · niente in programma`,
  calmDay: 'Giornata tranquilla: nessuna cura in programma.',
} satisfies Dict['calendar'];
