// History screen and weekly care chart (en).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 day' : `${n} days`);
const tasks = (n: number) => (n === 1 ? '1 task' : `${n} tasks`);

export default {
  title: 'History',
  subtitle: 'Your plant care, no guilt counter',
  empty: {
    title: 'Your history starts with your first care task',
    body: "Every watering, feeding or harvest is logged here with its date and time. You'll also see the rhythms the app learns for each plant.",
  },
  last30: 'Care in the last 30 days',
  sameAsBefore: 'Same as the previous 30 days',
  vsBefore: (delta: number) => `${delta > 0 ? '+' : '−'}${Math.abs(delta)} vs. the previous 30 days`,
  tiles: {
    water: 'Waterings',
    waterNote: 'last 30 days',
    saved: 'Waterings skipped',
    savedNote: 'soil still moist',
    streak: 'Weeks in a row',
    streakNote: 'with at least one task',
    plants: 'Plants tracked',
    remindersNote: (n: number) => (n === 1 ? '1 active reminder' : `${n} active reminders`),
  },
  perWeek: 'Care per week',
  byType: 'By type of care',
  days30: '30 days',
  rhythms: 'Learned rhythms',
  rhythmsEmpty: 'Watering rhythms get more precise with every soil check. Adjustments will show up here.',
  journal: 'Log',
  entries: (n: number) => (n === 1 ? '1 entry' : `${n} entries`),
  all: 'All',
  deletedPlant: 'Deleted plant',
  seeMore: (n: number) => `See more (${n})`,
  snoozed: (n: number) => `Postponed (+${days(n)})`,
  bars: {
    count: tasks,
    thisWeek: 'this week',
    weekOf: (date: string) => `week of ${date}`,
    columnA11y: (date: string, n: number) => `Week of ${date}: ${tasks(n)}`,
    axisThisWeek: 'This week',
  },
} satisfies Dict['stats'];
