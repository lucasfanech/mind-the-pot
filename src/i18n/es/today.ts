// Pantalla Hoy, consejos y avisos de los cuidados (es).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 día' : `${n} días`);
const inDays = (n: number) => (n === 1 ? 'mañana' : `en ${n} días`);
const adjusted = (interval?: string) => (interval ? ` (ritmo ajustado a ${interval})` : '');

export default {
  title: 'Hoy',
  addPlant: 'Añadir una planta',
  checkNow: 'Revisar ahora',
  plantCount: (n: number) => (n === 1 ? '1 planta' : `${n} plantas`),
  overdue: 'Con un poco de retraso',
  upcoming: 'Para esta semana',
  pastCare: '+ Cuidado olvidado',
  nothingUpcoming: 'Nada previsto en los próximos 7 días.',
  seeMore: (n: number) => `Ver ${n} más en el calendario`,
  hero: {
    todo: 'Pendiente',
    stillMoist: 'Aún húmeda',
    snooze: 'Posponer',
    dryWatered: 'Seca, regada',
    done: 'Hecho',
  },
  plannedAgo: (n: number) => (n === 1 ? 'Tocaba ayer' : `Tocaba hace ${n} días`),
  rhythm: (interval: string) => `Cada ${interval}`,
  hints: {
    water: 'Revisa los primeros 2 cm de tierra: si está seca al tacto, riega con suavidad.',
    mist: 'Pulveriza las hojas por la mañana, con agua a temperatura ambiente.',
    fertilize: 'Añade el abono al agua de riego, a media dosis si dudas.',
    rotate: 'Gira la maceta un cuarto de vuelta para que la planta crezca recta.',
    prune: 'Quita las hojas secas o dañadas con unas tijeras limpias.',
    repot: 'Pásala a una maceta 2 o 3 cm más grande, con sustrato nuevo.',
    harvest: 'Cosecha lo que esté maduro, mejor por la mañana: la planta seguirá produciendo.',
  },
  actions: {
    water: 'Revisar la tierra',
    mist: 'Pulverizar',
    fertilize: 'Abono',
    rotate: 'Girar la maceta',
    prune: 'Podar',
    repot: 'Trasplantar',
    harvest: 'Cosechar',
  },
  toast: {
    done: 'Cuidado registrado · Ritmo mantenido',
    doneNext: (done: string, n: number) => `${done} · próximo recordatorio ${inDays(n)}`,
    snoozedWater: (n: number, interval?: string) =>
      `Entendido, dejamos respirar la tierra. Próxima revisión ${inDays(n)}${adjusted(interval)}.`,
    snoozed: (n: number, interval?: string) => `Pospuesto ${days(n)}${adjusted(interval)}.`,
  },
} satisfies Dict['today'];
