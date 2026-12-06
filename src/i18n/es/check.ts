// Revisión de la tierra y cuidado olvidado (es).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 día' : `${n} días`);
const inDays = (n: number) => (n === 0 ? 'hoy' : n === 1 ? 'mañana' : `en ${n} días`);
const ago = (n: number) => (n === 0 ? 'hoy' : n === 1 ? 'ayer' : `hace ${n} días`);
const early = 'Aún no tocaba: si sigue húmeda, es normal.';

export default {
  noWaterTask: 'Esta planta no tiene recordatorio de riego.',
  backToToday: 'Volver a Hoy',
  lastWateredUnknown: 'Último riego desconocido',
  wateredToday: 'Regada hoy',
  lastWateredAgo: (n: number) => `Último riego hace ${days(n)}`,
  soilQuestion: '¿Cómo está la tierra a 2 cm?',
  guideA11y: 'Guía: saber si la tierra está seca',
  guideLink: 'La guía',
  moist: {
    earlyAsPlanned: (n: number) => `${early} Próxima revisión ${inDays(n)}, como estaba previsto.`,
    earlySooner: (n: number, planned: number) =>
      `${early} Volveremos a revisar en ${days(n)} en lugar de ${planned}, sin cambiar su ritmo.`,
    lengthen: (interval: string) =>
      `Si sigue fresca o húmeda, pospón: Mind the Pot alargará automáticamente su intervalo a ${interval}.`,
    snooze: (n: number) => `Si sigue fresca o húmeda, pospón ${days(n)} sin culpa.`,
  },
  currentRhythm: (interval: string, seasonAdjusted: boolean) =>
    `Ritmo actual: ${interval}${seasonAdjusted ? ' (ajustado a la temporada)' : ''}`,
  feedback: {
    watered: 'Regada',
    wateredNext: (n: number) => `Regada · próxima revisión ${inDays(n)}`,
    snoozedNewInterval: (n: number, interval: string) => `Próxima revisión en ${days(n)} · Nuevo intervalo: ${interval}`,
    snoozedSameInterval: (n: number, interval: string) => `Próxima revisión en ${days(n)} · Ritmo sin cambios: ${interval}`,
  },
  water: 'Seca, la riego',
  moistEarly: (n: number) => `Aún húmeda, revisar en ${days(n)}`,
  moistSnooze: (n: number) => `Aún húmeda, posponer (+${days(n)})`,
  otherDelay: 'Otro plazo',
  delayTitle: '¿Posponer cuánto tiempo?',
  delayDays: days,

  pastTitle: 'Cuidado olvidado',
  pastIntro: '¿La regaste ayer? Anótalo aquí para mantener su ritmo al día.',
  addPlantFirst: 'Primero añade una planta.',
  plant: 'Planta',
  care: 'Cuidado',
  when: '¿Cuándo?',
  daysElapsed: 'Días transcurridos',
  whatTime: '¿A qué hora? (opcional)',
  careHour: 'Hora del cuidado',
  unknownHour: 'Desconocida',
  hour: (hour: string) => `${hour} h`,
  minutes: 'Minutos',
  note: 'Nota (opcional)',
  notePlaceholder: 'Ej.: la regó la vecina',
  savePast: 'Guardar un cuidado pasado',
  /** «a la 01:15», «a las 08:30». */
  pastSaved: (done: string, n: number, time?: string) =>
    `${done} · ${ago(n)}${time ? ` ${time.startsWith('01:') ? 'a la' : 'a las'} ${time}` : ''} · ritmo recalculado`,
} satisfies Dict['check'];
