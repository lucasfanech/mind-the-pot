// Nomes de meses e dias, formatos de data e duração (pt-BR).
import type { Dict } from '../fr/index.ts';

const day = (n: number) => (n === 1 ? '1 dia' : `${n} dias`);

export default {
  months: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  monthsShort: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  /** Domingo primeiro (ordem de `Date.getDay()`). */
  weekdays: ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'],
  /** Iniciais das colunas do calendário, segunda-feira primeiro. */
  weekLetters: ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'],
  /** « sexta-feira, 4 de dezembro » (a maiúscula inicial é adicionada depois) */
  long: (weekday: string, day: number, month: string) => `${weekday}, ${day} de ${month}`,
  /** « 24 dez » */
  short: (day: number, monthShort: string) => `${day} ${monthShort}`,
  /** « 12–20 dez » */
  rangeSameMonth: (from: number, to: number, monthShort: string) => `${from}–${to} ${monthShort}`,
  /** « dezembro de 2026 » (também « dez de 2026 ») */
  monthYear: (month: string, year: number) => `${month} de ${year}`,
  today: 'Hoje',
  tomorrow: 'Amanhã',
  yesterday: 'Ontem',
  inDays: (n: number) => `Em ${day(n)}`,
  daysAgo: (n: number) => `Há ${day(n)}`,
  /** Vencido há n dias, versão compacta: « -2 d ». */
  late: (n: number) => `-${n} d`,
  /** Ritmo ou duração: « 7 dias » */
  days: day,
  /** « 12 meses » */
  months_: (n: number) => (n === 1 ? '1 mês' : `${n} meses`),
} satisfies Dict['dates'];
