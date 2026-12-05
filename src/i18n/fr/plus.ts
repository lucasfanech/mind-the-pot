// Abonnement Mind the Pot+ : paywall (src/app/plus.tsx), phrases de prix (src/billing/plus.ts)
// et messages de l'achat (src/billing/billing.ts). Prix et devise viennent de Google Play, déjà formatés.
import type { BillingPeriod } from '../../billing/plus.ts';

const days = (n: number) => `${n} jour${n > 1 ? 's' : ''}`;

/** Période après « / » ou « par » : « an », « 3 mois », « semaine », « 10 jours ». */
function per(p: BillingPeriod): string {
  switch (p.unit) {
    case 'year':
      return p.count === 1 ? 'an' : `${p.count} ans`;
    case 'month':
      return p.count === 1 ? 'mois' : `${p.count} mois`;
    case 'week':
      return p.count === 1 ? 'semaine' : `${p.count} semaines`;
    default:
      return days(p.count);
  }
}

export default {
  headline: 'Tout pour garder tes plantes en vie reste gratuit.',
  intro: 'Pas de limite artificielle de plantes ni de rappels bloqués. Mind the Pot+ retire toutes les publicités et finance la suite de l’app.',
  freeTitle: 'Gratuit pour toujours',
  freeList: 'Plantes illimitées · Tous les soins · Calendrier adaptatif · Historique · Mode plant-sitter',
  freeAds: 'Avec quelques publicités discrètes, jamais pendant un soin.',
  includedTitle: 'Inclus dans Mind the Pot+',
  noAds: 'Aucune publicité : ni bannière, ni vidéo',
  upcomingTitle: 'En préparation, pas encore disponibles',
  /** Outils annoncés pour plus tard : affichés comme tels, jamais comme inclus. */
  upcoming: {
    photoId: 'Identification par photo',
    diagnosis: 'Diagnostic des maladies',
    luxmeter: 'Luxmètre intégré',
    sharing: 'Partage du foyer en temps réel',
  },
  active: 'Mind the Pot+ est actif : aucune publicité',
  simulated: 'Mind the Pot+ simulé (dev) : aucune publicité',
  manage: 'Gérer mon abonnement',
  pendingNote: 'Paiement en attente : Mind the Pot+ s’activera dès sa validation par Google Play.',
  opening: 'Ouverture de Google Play…',
  searching: 'Recherche…',
  restore: 'Restaurer mes achats',
  freeVersion: 'Version gratuite',
  restored: 'Abonnement restauré : plus aucune publicité',
  noneFound: 'Aucun abonnement Mind the Pot+ sur le compte Google de ce téléphone',
  restoreFailed: 'Google Play ne répond pas. Réessaie plus tard.',
  unavailableDevice: 'Les achats Google Play ne sont pas disponibles sur cet appareil (Play Store absent ou pas de compte Google).',

  // Prix et conditions. `price` est le prix formaté par Google Play (« 24,00 € ») : ne pas le retoucher.
  /** Prix affiché tant que Google Play n'a pas renvoyé l'offre (celui configuré dans la Play Console). */
  fallbackPrice: '24 €',
  /** Période en toutes lettres, après une barre oblique : « 24,00 € / an ». */
  period: (p: BillingPeriod) => per(p),
  /** Bouton d'achat avec essai gratuit. */
  ctaTrial: (trialDays: number, price: string, p: BillingPeriod) => `Essayer ${days(trialDays)} · puis ${price} / ${per(p)}`,
  /** Bouton d'achat sans essai (ancien abonné). */
  ctaSubscribe: (price: string, p: BillingPeriod) => `S'abonner · ${price} / ${per(p)}`,
  /** Conditions sous le bouton, exigées par Google Play : essai, prix, renouvellement, résiliation dans Google Play. */
  termsTrial: (trialDays: number, price: string, p: BillingPeriod) =>
    `${days(trialDays)} gratuit${trialDays > 1 ? 's' : ''}, puis ${price} par ${per(p)}, renouvelé automatiquement. Résilie avant la fin de l'essai dans Google Play pour ne rien payer.`,
  termsNoTrial: (price: string, p: BillingPeriod) => `${price} par ${per(p)}, renouvelé automatiquement. Résiliable à tout moment dans Google Play.`,

  // Messages de l'achat (src/billing/billing.ts)
  toastPending: 'Paiement en attente : Mind the Pot+ s’activera dès sa validation par Google Play',
  toastWelcome: 'Bienvenue dans Mind the Pot+ : plus aucune publicité',
  toastAlreadyActive: 'Ton abonnement Mind the Pot+ est déjà actif',
  errorNetwork: 'Google Play ne répond pas. Vérifie ta connexion et réessaie.',
  /** Aussi affiché sur le paywall quand Google Play ne renvoie aucune offre. */
  unavailable: 'Abonnement indisponible pour le moment. Réessaie plus tard.',
  errorBillingUnavailable: 'Les achats Google Play ne sont pas disponibles sur cet appareil.',
  errorFailed: "L'achat n'a pas abouti. Réessaie plus tard.",
};
