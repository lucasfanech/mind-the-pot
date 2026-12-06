// Tela Calendário (pt-BR).
import type { Dict } from '../fr/index.ts';

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const cares = (n: number) => (n === 1 ? '1 cuidado' : `${n} cuidados`);

export default {
  title: 'Calendário',
  month: 'Mês',
  week: 'Sem.',
  prevMonth: 'Mês anterior',
  nextMonth: 'Próximo mês',
  prevWeek: 'Semana anterior',
  nextWeek: 'Próxima semana',
  /** `date`: data longa da segunda-feira, com inicial maiúscula ("Segunda-feira, 30 de novembro"). */
  weekOf: (date: string) => `Semana de ${lowerFirst(date)}`,
  status: {
    todo: 'A fazer',
    overdue: 'Atrasado',
    postponed: 'Adiado',
    done: 'Feito',
  },
  legendOverdue: 'Atraso',
  dayA11y: (date: string, n: number) => (n > 0 ? `${date}, ${cares(n)}` : date),
  dayTitle: (date: string, n: number) => `${date} · ${cares(n)}`,
  nothingPlanned: (date: string) => `${date} · nada previsto`,
  calmDay: 'Dia tranquilo: nenhum cuidado previsto.',
} satisfies Dict['calendar'];
