// Tela Hoje, dicas e avisos dos cuidados (pt-BR).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 dia' : `${n} dias`);
const inDays = (n: number) => (n === 1 ? 'amanhã' : `em ${n} dias`);
const adjusted = (interval?: string) => (interval ? ` (ritmo ajustado para ${interval})` : '');

export default {
  title: 'Hoje',
  addPlant: 'Adicionar uma planta',
  checkNow: 'Para conferir agora',
  plantCount: (n: number) => (n === 1 ? '1 planta' : `${n} plantas`),
  overdue: 'Um pouco atrasadas',
  upcoming: 'Para esta semana',
  pastCare: '+ Cuidado esquecido',
  nothingUpcoming: 'Nada previsto para os próximos 7 dias.',
  seeMore: (n: number) => `Ver mais ${n} no calendário`,
  hero: {
    todo: 'A fazer',
    stillMoist: 'Ainda úmida',
    snooze: 'Adiar',
    dryWatered: 'Seca, regada',
    done: 'Feito',
  },
  plannedAgo: (n: number) => (n === 1 ? 'Prevista para ontem' : `Prevista há ${n} dias`),
  rhythm: (interval: string) => `A cada ${interval}`,
  hints: {
    water: 'Confira os primeiros 2 cm de terra: se estiver seca ao toque, regue com cuidado.',
    mist: 'Borrife as folhas de manhã, com água em temperatura ambiente.',
    fertilize: 'Misture o adubo na água da rega, em meia dose se estiver em dúvida.',
    rotate: 'Gire o vaso um quarto de volta para a planta crescer reta.',
    prune: 'Retire as folhas secas ou danificadas com uma tesoura limpa.',
    repot: 'Passe para um vaso 2 a 3 cm maior, com substrato novo.',
    harvest: 'Colha o que estiver maduro, de preferência de manhã: a planta continua produzindo.',
  },
  actions: {
    water: 'Conferir a terra',
    mist: 'Borrifar',
    fertilize: 'Adubo',
    rotate: 'Girar o vaso',
    prune: 'Podar',
    repot: 'Trocar de vaso',
    harvest: 'Colher',
  },
  toast: {
    done: 'Cuidado registrado · Ritmo mantido',
    doneNext: (done: string, n: number) => `${done} · próximo lembrete ${inDays(n)}`,
    snoozedWater: (n: number, interval?: string) =>
      `Entendido, vamos deixar a terra respirar. Próxima verificação ${inDays(n)}${adjusted(interval)}.`,
    snoozed: (n: number, interval?: string) => `Adiado por ${days(n)}${adjusted(interval)}.`,
  },
} satisfies Dict['today'];
