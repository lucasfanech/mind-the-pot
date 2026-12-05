// Pantalla Calendario (es).
import type { Dict } from '../fr/index.ts';

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const cares = (n: number) => (n === 1 ? '1 cuidado' : `${n} cuidados`);

export default {
  title: 'Calendario',
  month: 'Mes',
  week: 'Sem.',
  prevMonth: 'Mes anterior',
  nextMonth: 'Mes siguiente',
  prevWeek: 'Semana anterior',
  nextWeek: 'Semana siguiente',
  /** `date`: fecha larga del lunes, con mayúscula inicial («Lunes, 30 de noviembre»). */
  weekOf: (date: string) => `Semana del ${lowerFirst(date)}`,
  status: {
    todo: 'Pendiente',
    overdue: 'Atrasado',
    postponed: 'Pospuesto',
    done: 'Hecho',
  },
  legendOverdue: 'Retraso',
  dayA11y: (date: string, n: number) => (n > 0 ? `${date}, ${cares(n)}` : date),
  dayTitle: (date: string, n: number) => `${date} · ${cares(n)}`,
  nothingPlanned: (date: string) => `${date} · nada previsto`,
  calmDay: 'Día tranquilo: ningún cuidado previsto.',
} satisfies Dict['calendar'];
