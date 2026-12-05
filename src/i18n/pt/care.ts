// Cuidados, estações e notificações (pt-BR).
import type { Dict } from '../fr/index.ts';

export default {
  labels: {
    water: 'Rega',
    fertilize: 'Adubo',
    mist: 'Borrifação',
    rotate: 'Rotação',
    prune: 'Poda',
    repot: 'Troca de vaso',
    harvest: 'Colheita',
  },
  done: {
    water: 'Regada',
    fertilize: 'Adubada',
    mist: 'Borrifada',
    rotate: 'Virada para a luz',
    prune: 'Podada',
    repot: 'Vaso trocado',
    harvest: 'Colheita feita',
  },
  stillMoistNote: 'Terra úmida',
  seasonWinter: 'Inverno (-30%)',
  seasonSummer: 'Verão (+15%)',
  notif: {
    channelName: 'Lembrete do dia',
    channelDescription: 'Uma notificação agrupada de manhã, e outra no fim do dia se você quiser',
    morningTitle: 'Mind the Pot',
    morningTitleMany: (n: number) => (n === 1 ? 'Oi! 1 planta está esperando por você' : `Oi! ${n} plantas estão esperando por você`),
    eveningTitle: 'Lembrete de fim de dia',
    checkOne: (plant: string) => `Confira a terra de ${plant}. Ainda úmida? A gente adia, sem problema.`,
    careOne: (plant: string, care: string) => `${plant}: hoje é dia de ${care.toLowerCase()}.`,
    checkMany: (plant: string, others: number) =>
      `Confira a terra de ${plant} e de mais ${others === 1 ? 'uma planta' : `${others} plantas`}.`,
    careMany: (n: number) => (n === 1 ? 'Oi! 1 planta quer um carinho hoje.' : `Oi! ${n} plantas querem um carinho hoje.`),
    eveningCheckOne: (plant: string) => `A terra de ${plant} ainda não foi conferida hoje. Leva só dois segundos.`,
    eveningCareOne: (plant: string, care: string) => `${plant}: hoje ainda é dia de ${care.toLowerCase()}. Você também pode adiar.`,
    eveningMany: (n: number) =>
      `${n === 1 ? 'Ainda falta 1 planta' : `Ainda faltam ${n} plantas`} para olhar hoje. Sem pressão: adiar também é uma resposta.`,
  },
} satisfies Dict['care'];
