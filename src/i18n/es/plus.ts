// Suscripción Mind the Pot+ (es). Misma forma que ../fr/plus.ts. Los precios vienen de Google Play, ya formateados.
import type { BillingPeriod } from '../../billing/plus.ts';
import type { Dict } from '../fr/index.ts';

const days = (n: number) => `${n} día${n === 1 ? '' : 's'}`;

/** Tras la barra: «año», «3 meses», «semana», «10 días». */
function unit(p: BillingPeriod): string {
  switch (p.unit) {
    case 'year':
      return p.count === 1 ? 'año' : `${p.count} años`;
    case 'month':
      return p.count === 1 ? 'mes' : `${p.count} meses`;
    case 'week':
      return p.count === 1 ? 'semana' : `${p.count} semanas`;
    default:
      return days(p.count);
  }
}

/** «al año», «al mes», «a la semana», «cada 3 meses». */
function every(p: BillingPeriod): string {
  if (p.count !== 1) return `cada ${unit(p)}`;
  return { year: 'al año', month: 'al mes', week: 'a la semana', day: 'al día' }[p.unit];
}

export default {
  headline: 'Todo lo necesario para mantener tus plantas con vida sigue siendo gratis.',
  intro: 'Sin límite artificial de plantas ni recordatorios bloqueados. Mind the Pot+ quita todos los anuncios y financia el futuro de la app.',
  freeTitle: 'Gratis para siempre',
  freeList: 'Plantas ilimitadas · Todos los cuidados · Calendario adaptativo · Historial · Modo cuidador',
  freeAds: 'Con algunos anuncios discretos, nunca durante un cuidado.',
  includedTitle: 'Incluido en Mind the Pot+',
  noAds: 'Cero anuncios: ni banners ni videos',
  upcomingTitle: 'En preparación, aún no disponibles',
  upcoming: {
    photoId: 'Identificación por foto',
    diagnosis: 'Diagnóstico de enfermedades',
    luxmeter: 'Luxómetro integrado',
    sharing: 'Hogar compartido en tiempo real',
  },
  active: 'Mind the Pot+ está activo: sin anuncios',
  simulated: 'Mind the Pot+ simulado (dev): sin anuncios',
  manage: 'Gestionar mi suscripción',
  pendingNote: 'Pago pendiente: Mind the Pot+ se activará en cuanto Google Play lo confirme.',
  opening: 'Abriendo Google Play…',
  searching: 'Buscando…',
  restore: 'Restaurar compras',
  freeVersion: 'Versión gratuita',
  restored: 'Suscripción restaurada: adiós a los anuncios',
  noneFound: 'No hay ninguna suscripción a Mind the Pot+ en la cuenta de Google de este teléfono',
  restoreFailed: 'Google Play no responde. Inténtalo más tarde.',
  unavailableDevice: 'Las compras de Google Play no están disponibles en este dispositivo (sin Play Store o sin cuenta de Google).',

  fallbackPrice: '24 €',
  period: (p: BillingPeriod) => unit(p),
  ctaTrial: (trialDays: number, price: string, p: BillingPeriod) => `Prueba ${days(trialDays)} gratis · luego ${price}/${unit(p)}`,
  ctaSubscribe: (price: string, p: BillingPeriod) => `Suscríbete · ${price}/${unit(p)}`,
  termsTrial: (trialDays: number, price: string, p: BillingPeriod) =>
    `${days(trialDays)} gratis, luego ${price} ${every(p)}, con renovación automática. Cancela en Google Play antes de que termine la prueba para no pagar nada.`,
  termsNoTrial: (price: string, p: BillingPeriod) =>
    `${price} ${every(p)}, con renovación automática. Puedes cancelar cuando quieras en Google Play.`,

  toastPending: 'Pago pendiente: Mind the Pot+ se activará en cuanto Google Play lo confirme',
  toastWelcome: 'Te damos la bienvenida a Mind the Pot+: adiós a los anuncios',
  toastAlreadyActive: 'Tu suscripción a Mind the Pot+ ya está activa',
  errorNetwork: 'Google Play no responde. Revisa tu conexión e inténtalo de nuevo.',
  unavailable: 'Suscripción no disponible por ahora. Inténtalo más tarde.',
  errorBillingUnavailable: 'Las compras de Google Play no están disponibles en este dispositivo.',
  errorFailed: 'La compra no se completó. Inténtalo más tarde.',
} satisfies Dict['plus'];
