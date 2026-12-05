// Abo Mind the Pot+ (de). Gleiche Form wie ../fr/plus.ts. Preise kommen fertig formatiert von Google Play.
import type { BillingPeriod } from '../../billing/plus.ts';
import type { Dict } from '../fr/index.ts';

const days = (n: number) => `${n} ${n === 1 ? 'Tag' : 'Tage'}`;

/** Nach dem Schrägstrich: „Jahr“, „3 Monate“, „Woche“, „10 Tage“. */
function unit(p: BillingPeriod): string {
  switch (p.unit) {
    case 'year':
      return p.count === 1 ? 'Jahr' : `${p.count} Jahre`;
    case 'month':
      return p.count === 1 ? 'Monat' : `${p.count} Monate`;
    case 'week':
      return p.count === 1 ? 'Woche' : `${p.count} Wochen`;
    default:
      return days(p.count);
  }
}

/** „pro Jahr“, „alle 3 Monate“. */
const every = (p: BillingPeriod) => (p.count === 1 ? `pro ${unit(p)}` : `alle ${unit(p)}`);

export default {
  headline: 'Alles, was deine Pflanzen am Leben hält, bleibt kostenlos.',
  intro: 'Kein künstliches Pflanzenlimit, keine gesperrten Erinnerungen. Mind the Pot+ entfernt alle Anzeigen und finanziert die Zukunft der App.',
  freeTitle: 'Für immer kostenlos',
  freeList: 'Unbegrenzt Pflanzen · Alle Pflegearten · Adaptiver Kalender · Verlauf · Pflanzensitter-Modus',
  freeAds: 'Mit ein paar dezenten Anzeigen, nie mitten in der Pflege.',
  includedTitle: 'In Mind the Pot+ enthalten',
  noAds: 'Keine Werbung: weder Banner noch Videos',
  upcomingTitle: 'In Vorbereitung, noch nicht verfügbar',
  upcoming: {
    photoId: 'Pflanzenerkennung per Foto',
    diagnosis: 'Krankheitsdiagnose',
    luxmeter: 'Eingebauter Lichtmesser',
    sharing: 'Haushalt in Echtzeit teilen',
  },
  active: 'Mind the Pot+ ist aktiv: keine Werbung',
  simulated: 'Mind the Pot+ simuliert (Dev): keine Werbung',
  manage: 'Mein Abo verwalten',
  pendingNote: 'Zahlung ausstehend: Mind the Pot+ wird aktiviert, sobald Google Play sie bestätigt.',
  opening: 'Google Play wird geöffnet…',
  searching: 'Suche läuft…',
  restore: 'Käufe wiederherstellen',
  freeVersion: 'Gratisversion',
  restored: 'Abo wiederhergestellt: keine Werbung mehr',
  noneFound: 'Kein Mind the Pot+-Abo im Google-Konto dieses Telefons',
  restoreFailed: 'Google Play antwortet nicht. Versuch es später noch einmal.',
  unavailableDevice: 'Käufe über Google Play sind auf diesem Gerät nicht verfügbar (kein Play Store oder kein Google-Konto).',

  fallbackPrice: '24 €',
  period: (p: BillingPeriod) => unit(p),
  ctaTrial: (trialDays: number, price: string, p: BillingPeriod) => `${days(trialDays)} gratis testen · dann ${price}/${unit(p)}`,
  ctaSubscribe: (price: string, p: BillingPeriod) => `Abonnieren · ${price}/${unit(p)}`,
  termsTrial: (trialDays: number, price: string, p: BillingPeriod) =>
    `${days(trialDays)} gratis, danach ${price} ${every(p)}, verlängert sich automatisch. Kündige vor Ende des Testzeitraums in Google Play, dann zahlst du nichts.`,
  termsNoTrial: (price: string, p: BillingPeriod) => `${price} ${every(p)}, verlängert sich automatisch. Jederzeit in Google Play kündbar.`,

  toastPending: 'Zahlung ausstehend: Mind the Pot+ wird aktiviert, sobald Google Play sie bestätigt',
  toastWelcome: 'Willkommen bei Mind the Pot+: keine Werbung mehr',
  toastAlreadyActive: 'Dein Mind the Pot+-Abo ist schon aktiv',
  errorNetwork: 'Google Play antwortet nicht. Prüf deine Verbindung und versuch es noch einmal.',
  unavailable: 'Abo gerade nicht verfügbar. Versuch es später noch einmal.',
  errorBillingUnavailable: 'Käufe über Google Play sind auf diesem Gerät nicht verfügbar.',
  errorFailed: 'Der Kauf hat nicht geklappt. Versuch es später noch einmal.',
} satisfies Dict['plus'];
