// Assinatura Mind the Pot+ (pt-BR). Mesma forma de ../fr/plus.ts. Os preços vêm do Google Play, já formatados.
import type { BillingPeriod } from '../../billing/plus.ts';
import type { Dict } from '../fr/index.ts';

const days = (n: number) => `${n} dia${n === 1 ? '' : 's'}`;

/** Depois da barra: "ano", "3 meses", "semana", "10 dias". */
function unit(p: BillingPeriod): string {
  switch (p.unit) {
    case 'year':
      return p.count === 1 ? 'ano' : `${p.count} anos`;
    case 'month':
      return p.count === 1 ? 'mês' : `${p.count} meses`;
    case 'week':
      return p.count === 1 ? 'semana' : `${p.count} semanas`;
    default:
      return days(p.count);
  }
}

/** "por ano", "a cada 3 meses". */
const every = (p: BillingPeriod) => (p.count === 1 ? `por ${unit(p)}` : `a cada ${unit(p)}`);

export default {
  headline: 'Tudo para manter suas plantas vivas continua grátis.',
  intro: 'Sem limite artificial de plantas nem lembretes bloqueados. O Mind the Pot+ remove todos os anúncios e financia o futuro do app.',
  freeTitle: 'Grátis para sempre',
  freeList: 'Plantas ilimitadas · Todos os cuidados · Calendário adaptável · Histórico · Modo cuidador das plantas',
  freeAds: 'Com alguns anúncios discretos, nunca durante um cuidado.',
  includedTitle: 'Incluído no Mind the Pot+',
  noAds: 'Nenhum anúncio: nem banner, nem vídeo',
  upcomingTitle: 'Em preparação, ainda não disponíveis',
  upcoming: {
    photoId: 'Identificação por foto',
    diagnosis: 'Diagnóstico de doenças',
    luxmeter: 'Luxímetro integrado',
    sharing: 'Casa compartilhada em tempo real',
  },
  active: 'O Mind the Pot+ está ativo: nenhum anúncio',
  simulated: 'Mind the Pot+ simulado (dev): nenhum anúncio',
  manage: 'Gerenciar minha assinatura',
  pendingNote: 'Pagamento pendente: o Mind the Pot+ será ativado assim que o Google Play confirmar.',
  opening: 'Abrindo o Google Play…',
  searching: 'Buscando…',
  restore: 'Restaurar compras',
  freeVersion: 'Versão grátis',
  restored: 'Assinatura restaurada: chega de anúncios',
  noneFound: 'Nenhuma assinatura do Mind the Pot+ na conta Google deste celular',
  restoreFailed: 'O Google Play não está respondendo. Tente de novo mais tarde.',
  unavailableDevice: 'As compras do Google Play não estão disponíveis neste aparelho (sem Play Store ou sem conta Google).',

  fallbackPrice: '€ 24',
  period: (p: BillingPeriod) => unit(p),
  ctaTrial: (trialDays: number, price: string, p: BillingPeriod) => `Teste ${days(trialDays)} grátis · depois ${price}/${unit(p)}`,
  ctaSubscribe: (price: string, p: BillingPeriod) => `Assinar · ${price}/${unit(p)}`,
  termsTrial: (trialDays: number, price: string, p: BillingPeriod) =>
    `${days(trialDays)} grátis, depois ${price} ${every(p)}, com renovação automática. Cancele no Google Play antes do fim do teste para não pagar nada.`,
  termsNoTrial: (price: string, p: BillingPeriod) => `${price} ${every(p)}, com renovação automática. Cancele quando quiser no Google Play.`,

  toastPending: 'Pagamento pendente: o Mind the Pot+ será ativado assim que o Google Play confirmar',
  toastWelcome: 'Boas-vindas ao Mind the Pot+: chega de anúncios',
  toastAlreadyActive: 'Sua assinatura do Mind the Pot+ já está ativa',
  errorNetwork: 'O Google Play não está respondendo. Confira sua conexão e tente de novo.',
  unavailable: 'Assinatura indisponível no momento. Tente de novo mais tarde.',
  errorBillingUnavailable: 'As compras do Google Play não estão disponíveis neste aparelho.',
  errorFailed: 'A compra não foi concluída. Tente de novo mais tarde.',
} satisfies Dict['plus'];
