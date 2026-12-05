// Cuidados, estaciones y notificaciones (es).
import type { Dict } from '../fr/index.ts';

export default {
  labels: {
    water: 'Riego',
    fertilize: 'Abono',
    mist: 'Pulverización',
    rotate: 'Rotación',
    prune: 'Poda',
    repot: 'Trasplante',
    harvest: 'Cosecha',
  },
  done: {
    water: 'Regada',
    fertilize: 'Abonada',
    mist: 'Pulverizada',
    rotate: 'Girada hacia la luz',
    prune: 'Podada',
    repot: 'Trasplantada',
    harvest: 'Cosecha hecha',
  },
  stillMoistNote: 'Tierra húmeda',
  seasonWinter: 'Invierno (-30 %)',
  seasonSummer: 'Verano (+15 %)',
  notif: {
    channelName: 'Recordatorio diario',
    channelDescription: 'Una notificación agrupada por la mañana, y otra por la tarde si quieres',
    morningTitle: 'Mind the Pot',
    morningTitleMany: (n: number) => (n === 1 ? '¡Hola! 1 planta te espera' : `¡Hola! ${n} plantas te esperan`),
    eveningTitle: 'Recordatorio de la tarde',
    checkOne: (plant: string) => `Revisa la tierra de tu ${plant}. ¿Sigue húmeda? Lo posponemos sin problema.`,
    careOne: (plant: string, care: string) => `${plant}: hoy toca ${care.toLowerCase()}.`,
    checkMany: (plant: string, others: number) =>
      `Revisa la tierra de tu ${plant} y de ${others === 1 ? 'otra planta' : `${others} plantas más`}.`,
    careMany: (n: number) =>
      n === 1 ? '¡Hola! 1 planta quiere un poco de cariño hoy.' : `¡Hola! ${n} plantas quieren un poco de cariño hoy.`,
    eveningCheckOne: (plant: string) => `La tierra de tu ${plant} aún no se ha revisado hoy. Bastan dos segundos.`,
    eveningCareOne: (plant: string, care: string) => `${plant}: hoy aún toca ${care.toLowerCase()}. También puedes posponerlo.`,
    eveningMany: (n: number) =>
      `${n === 1 ? 'Queda 1 planta' : `Quedan ${n} plantas`} por mirar hoy. Sin presión: posponer también es una respuesta.`,
  },
} satisfies Dict['care'];
