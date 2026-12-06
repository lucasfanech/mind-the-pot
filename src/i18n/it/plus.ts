// Abbonamento Mind the Pot+ (it). Stessa forma di ../fr/plus.ts. I prezzi arrivano da Google Play, già formattati.
import type { BillingPeriod } from '../../billing/plus.ts';
import type { Dict } from '../fr/index.ts';

const days = (n: number) => `${n} giorn${n === 1 ? 'o' : 'i'}`;

/** Dopo la barra: «anno», «3 mesi», «settimana», «10 giorni». */
function unit(p: BillingPeriod): string {
  switch (p.unit) {
    case 'year':
      return p.count === 1 ? 'anno' : `${p.count} anni`;
    case 'month':
      return p.count === 1 ? 'mese' : `${p.count} mesi`;
    case 'week':
      return p.count === 1 ? 'settimana' : `${p.count} settimane`;
    default:
      return days(p.count);
  }
}

/** «all'anno», «al mese», «a settimana», «ogni 3 mesi». */
function every(p: BillingPeriod): string {
  if (p.count !== 1) return `ogni ${unit(p)}`;
  return { year: "all'anno", month: 'al mese', week: 'a settimana', day: 'al giorno' }[p.unit];
}

export default {
  headline: 'Tutto il necessario per tenere in vita le tue piante resta gratis.',
  intro: "Nessun limite artificiale di piante, nessun promemoria bloccato. Mind the Pot+ toglie tutta la pubblicità e finanzia il futuro dell'app.",
  freeTitle: 'Gratis per sempre',
  freeList: 'Piante illimitate · Tutte le cure · Calendario adattivo · Storico · Modalità plant sitter',
  freeAds: 'Con qualche annuncio discreto, mai durante una cura.',
  includedTitle: 'Incluso in Mind the Pot+',
  noAds: 'Nessuna pubblicità: né banner, né video',
  upcomingTitle: 'In preparazione, non ancora disponibili',
  upcoming: {
    photoId: 'Riconoscimento da foto',
    diagnosis: 'Diagnosi delle malattie',
    luxmeter: 'Luxmetro integrato',
    sharing: 'Casa condivisa in tempo reale',
  },
  active: 'Mind the Pot+ è attivo: nessuna pubblicità',
  simulated: 'Mind the Pot+ simulato (dev): nessuna pubblicità',
  manage: 'Gestisci il mio abbonamento',
  pendingNote: 'Pagamento in attesa: Mind the Pot+ si attiverà appena Google Play lo confermerà.',
  opening: 'Apertura di Google Play…',
  searching: 'Ricerca…',
  restore: 'Ripristina acquisti',
  freeVersion: 'Versione gratuita',
  restored: 'Abbonamento ripristinato: niente più pubblicità',
  noneFound: "Nessun abbonamento Mind the Pot+ sull'account Google di questo telefono",
  restoreFailed: 'Google Play non risponde. Riprova più tardi.',
  unavailableDevice: 'Gli acquisti Google Play non sono disponibili su questo dispositivo (Play Store assente o nessun account Google).',

  fallbackPrice: '24 €',
  period: (p: BillingPeriod) => unit(p),
  ctaTrial: (trialDays: number, price: string, p: BillingPeriod) => `Prova ${days(trialDays)} gratis · poi ${price}/${unit(p)}`,
  ctaSubscribe: (price: string, p: BillingPeriod) => `Abbonati · ${price}/${unit(p)}`,
  termsTrial: (trialDays: number, price: string, p: BillingPeriod) =>
    `${days(trialDays)} gratis, poi ${price} ${every(p)}, con rinnovo automatico. Disdici su Google Play prima della fine della prova per non pagare nulla.`,
  termsNoTrial: (price: string, p: BillingPeriod) =>
    `${price} ${every(p)}, con rinnovo automatico. Puoi disdire in qualsiasi momento su Google Play.`,

  toastPending: 'Pagamento in attesa: Mind the Pot+ si attiverà appena Google Play lo confermerà',
  toastWelcome: 'Ti diamo il benvenuto in Mind the Pot+: niente più pubblicità',
  toastAlreadyActive: 'Il tuo abbonamento Mind the Pot+ è già attivo',
  errorNetwork: 'Google Play non risponde. Controlla la connessione e riprova.',
  unavailable: 'Abbonamento non disponibile al momento. Riprova più tardi.',
  errorBillingUnavailable: 'Gli acquisti Google Play non sono disponibili su questo dispositivo.',
  errorFailed: "L'acquisto non è andato a buon fine. Riprova più tardi.",
} satisfies Dict['plus'];
