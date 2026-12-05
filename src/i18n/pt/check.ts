// Verificação da terra e cuidado esquecido (pt-BR).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 dia' : `${n} dias`);
const inDays = (n: number) => (n === 0 ? 'hoje' : n === 1 ? 'amanhã' : `em ${n} dias`);
const ago = (n: number) => (n === 0 ? 'hoje' : n === 1 ? 'ontem' : `há ${n} dias`);
const early = 'Ainda não está na hora: se estiver úmida, é normal.';

export default {
  noWaterTask: 'Esta planta não tem lembrete de rega.',
  backToToday: 'Voltar para Hoje',
  lastWateredUnknown: 'Última rega desconhecida',
  wateredToday: 'Regada hoje',
  lastWateredAgo: (n: number) => `Última rega há ${days(n)}`,
  soilQuestion: 'Como está a terra a 2 cm?',
  guideA11y: 'Guia: como saber se a terra está seca',
  guideLink: 'O guia',
  moist: {
    earlyAsPlanned: (n: number) => `${early} Próxima verificação ${inDays(n)}, como previsto.`,
    earlySooner: (n: number, planned: number) =>
      `${early} Vamos verificar de novo em ${days(n)} em vez de ${planned}, sem mudar o ritmo dela.`,
    lengthen: (interval: string) =>
      `Se ainda estiver fresca ou úmida, adie: o Mind the Pot vai aumentar o intervalo automaticamente para ${interval}.`,
    snooze: (n: number) => `Se ainda estiver fresca ou úmida, adie por ${days(n)}, sem culpa.`,
  },
  currentRhythm: (interval: string, seasonAdjusted: boolean) =>
    `Ritmo atual: ${interval}${seasonAdjusted ? ' (ajustado para a estação)' : ''}`,
  feedback: {
    watered: 'Regada',
    wateredNext: (n: number) => `Regada · próxima verificação ${inDays(n)}`,
    snoozedNewInterval: (n: number, interval: string) => `Próxima verificação em ${days(n)} · Novo intervalo: ${interval}`,
    snoozedSameInterval: (n: number, interval: string) => `Próxima verificação em ${days(n)} · Ritmo mantido: ${interval}`,
  },
  water: 'Seca, vou regar',
  moistEarly: (n: number) => `Ainda úmida, ver de novo em ${days(n)}`,
  moistSnooze: (n: number) => `Ainda úmida, adiar (+${days(n)})`,
  otherDelay: 'Outro prazo',
  delayTitle: 'Adiar por quanto tempo?',
  delayDays: days,

  pastTitle: 'Cuidado esquecido',
  pastIntro: 'Regou ontem? Registre aqui para manter o ritmo dela certinho.',
  addPlantFirst: 'Adicione uma planta primeiro.',
  plant: 'Planta',
  care: 'Cuidado',
  when: 'Quando?',
  daysElapsed: 'Dias passados',
  whatTime: 'Que horas? (opcional)',
  careHour: 'Hora do cuidado',
  unknownHour: 'Desconhecida',
  hour: (hour: string) => `${hour}h`,
  minutes: 'Minutos',
  note: 'Observação (opcional)',
  notePlaceholder: 'Ex.: regada pela vizinha',
  savePast: 'Salvar um cuidado passado',
  /** "à 01:15", "às 08:30". */
  pastSaved: (done: string, n: number, time?: string) =>
    `${done} · ${ago(n)}${time ? ` ${time.startsWith('01:') ? 'à' : 'às'} ${time}` : ''} · ritmo recalculado`,
} satisfies Dict['check'];
