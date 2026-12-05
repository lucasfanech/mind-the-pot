// Pantalla Historial y gráfico de cuidados por semana (es).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 día' : `${n} días`);
const cares = (n: number) => (n === 1 ? '1 cuidado' : `${n} cuidados`);

export default {
  title: 'Historial',
  subtitle: 'Tus cuidados, sin contador de culpa',
  empty: {
    title: 'Tu historial empieza con el primer cuidado',
    body: 'Cada riego, abono o cosecha se anota aquí con su fecha y hora. También verás los ritmos que la app aprende para cada planta.',
  },
  last30: 'Cuidados en los últimos 30 días',
  sameAsBefore: 'Igual que los 30 días anteriores',
  vsBefore: (delta: number) => `${delta > 0 ? '+' : '−'}${Math.abs(delta)} respecto a los 30 días anteriores`,
  tiles: {
    water: 'Riegos',
    waterNote: 'últimos 30 días',
    saved: 'Riegos evitados',
    savedNote: 'tierra aún húmeda',
    streak: 'Semanas seguidas',
    streakNote: 'con al menos un cuidado',
    plants: 'Plantas cuidadas',
    remindersNote: (n: number) => (n === 1 ? '1 recordatorio activo' : `${n} recordatorios activos`),
  },
  perWeek: 'Cuidados por semana',
  byType: 'Por tipo de cuidado',
  days30: '30 días',
  rhythms: 'Ritmos aprendidos',
  rhythmsEmpty: 'Los ritmos de riego se afinan con cada revisión de la tierra. Los ajustes aparecerán aquí.',
  journal: 'Diario',
  entries: (n: number) => (n === 1 ? '1 entrada' : `${n} entradas`),
  all: 'Todos',
  deletedPlant: 'Planta eliminada',
  seeMore: (n: number) => `Ver más (${n})`,
  snoozed: (n: number) => `Pospuesto (+${days(n)})`,
  bars: {
    count: cares,
    thisWeek: 'esta semana',
    weekOf: (date: string) => `semana del ${date}`,
    columnA11y: (date: string, n: number) => `Semana del ${date}: ${cares(n)}`,
    axisThisWeek: 'Esta semana',
  },
} satisfies Dict['stats'];
