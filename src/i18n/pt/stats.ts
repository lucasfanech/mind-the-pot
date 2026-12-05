// Tela Histórico e gráfico de cuidados por semana (pt-BR).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 dia' : `${n} dias`);
const cares = (n: number) => (n === 1 ? '1 cuidado' : `${n} cuidados`);

export default {
  title: 'Histórico',
  subtitle: 'Seus cuidados, sem contador de culpa',
  empty: {
    title: 'Seu histórico começa no primeiro cuidado',
    body: 'Cada rega, adubação ou colheita fica registrada aqui com data e hora. Você também vai ver os ritmos que o app aprende para cada planta.',
  },
  last30: 'Cuidados nos últimos 30 dias',
  sameAsBefore: 'O mesmo que nos 30 dias anteriores',
  vsBefore: (delta: number) => `${delta > 0 ? '+' : '−'}${Math.abs(delta)} em relação aos 30 dias anteriores`,
  tiles: {
    water: 'Regas',
    waterNote: 'últimos 30 dias',
    saved: 'Regas evitadas',
    savedNote: 'terra ainda úmida',
    streak: 'Semanas seguidas',
    streakNote: 'com pelo menos um cuidado',
    plants: 'Suas plantas',
    remindersNote: (n: number) => (n === 1 ? '1 lembrete ativo' : `${n} lembretes ativos`),
  },
  perWeek: 'Cuidados por semana',
  byType: 'Por tipo de cuidado',
  days30: '30 dias',
  rhythms: 'Ritmos aprendidos',
  rhythmsEmpty: 'Os ritmos de rega ficam mais precisos a cada verificação da terra. Os ajustes vão aparecer aqui.',
  journal: 'Diário',
  entries: (n: number) => (n === 1 ? '1 registro' : `${n} registros`),
  all: 'Todos',
  deletedPlant: 'Planta excluída',
  seeMore: (n: number) => `Ver mais (${n})`,
  snoozed: (n: number) => `Adiado (+${days(n)})`,
  bars: {
    count: cares,
    thisWeek: 'esta semana',
    weekOf: (date: string) => `semana de ${date}`,
    columnA11y: (date: string, n: number) => `Semana de ${date}: ${cares(n)}`,
    axisThisWeek: 'Esta semana',
  },
} satisfies Dict['stats'];
