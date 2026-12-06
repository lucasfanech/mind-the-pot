// Calendar screen (en).
import type { Dict } from '../fr/index.ts';

const tasks = (n: number) => (n === 1 ? '1 task' : `${n} tasks`);

export default {
  title: 'Calendar',
  month: 'Month',
  week: 'Week',
  prevMonth: 'Previous month',
  nextMonth: 'Next month',
  prevWeek: 'Previous week',
  nextWeek: 'Next week',
  weekOf: (date: string) => `Week of ${date}`,
  status: {
    todo: 'To do',
    overdue: 'Overdue',
    postponed: 'Postponed',
    done: 'Done',
  },
  legendOverdue: 'Late',
  dayA11y: (date: string, n: number) => (n > 0 ? `${date}, ${tasks(n)}` : date),
  dayTitle: (date: string, n: number) => `${date} · ${tasks(n)}`,
  nothingPlanned: (date: string) => `${date} · nothing planned`,
  calmDay: 'A calm day: nothing planned.',
} satisfies Dict['calendar'];
