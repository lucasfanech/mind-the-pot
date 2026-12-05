// Règles de l'abonnement Mind the Pot+ indépendantes de React Native (testées par `npm test`).
//
// Produit Google Play : abonnement `mind_the_pot_plus`, forfait de base annuel `annuel` (24 €/an,
// renouvellement automatique) et offre `essai-14j` (14 jours gratuits, nouveaux abonnés seulement).
// Google Play ne renvoie l'offre d'essai qu'aux comptes qui y ont droit : sinon on vend le forfait seul.
// Les phrases (bouton, conditions) viennent du dictionnaire `plus` de la langue courante ; prix et devise
// restent ceux formatés par Google Play.
import { tr } from '../i18n/index.ts';

/** Identifiant du produit d'abonnement dans la Play Console. */
export const PLUS_PRODUCT_ID = 'mind_the_pot_plus';
/** Forfait de base annuel. */
export const PLUS_BASE_PLAN_ID = 'annuel';
/** Nom du paquet Android (lien vers la gestion de l'abonnement dans Google Play). */
export const ANDROID_PACKAGE = 'com.mindthepot.app';

/** Phase de prix d'une offre Google Play (forme des `PricingPhaseAndroid` d'expo-iap). */
export interface PricingPhaseLike {
  billingPeriod: string;
  formattedPrice: string;
  priceAmountMicros: string;
  billingCycleCount: number;
  recurrenceMode: number;
}

/** Offre d'abonnement telle que renvoyée par `fetchProducts` (champs utilisés ici). */
export interface SubscriptionOfferLike {
  basePlanIdAndroid?: string | null;
  offerTokenAndroid?: string | null;
  pricingPhasesAndroid?: { pricingPhaseList: PricingPhaseLike[] } | null;
}

/** Achat tel que renvoyé par Google Play (champs utilisés ici). */
export interface PurchaseLike {
  productId: string;
  purchaseState: string;
  isSuspendedAndroid?: boolean | null;
  isAcknowledgedAndroid?: boolean | null;
}

/** Offre retenue pour le bouton d'achat. */
export interface PlusOffer {
  offerToken: string;
  /** Jours gratuits avant le premier paiement (0 sans essai). */
  trialDays: number;
  /** Prix renouvelé, formaté par Google Play dans la devise de l'utilisateur (ex. « 24,00 € »). */
  price: string;
  /** Période ISO 8601 du prix renouvelé (P1Y, P1M…), mise en mots à l'affichage dans la langue courante. */
  period: string;
}

/** Période de facturation décomposée : P1Y → 1 an, P3M → 3 mois, P10D → 10 jours. */
export interface BillingPeriod {
  unit: 'year' | 'month' | 'week' | 'day';
  count: number;
}

/** Google Play : la phase se répète sans fin (prix du forfait de base). */
const INFINITE_RECURRING = 1;

/** Durée ISO 8601 (P14D, P2W, P1M, P1Y) en jours. */
export function periodDays(iso: string): number {
  const m = /^P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?$/.exec(iso);
  if (!m) return 0;
  const [, y, mo, w, d] = m.map((x) => Number(x ?? 0));
  return y * 365 + mo * 30 + w * 7 + d;
}

/** Période d'une seule unité (P1Y, P3M, P1W, P10D) telle quelle ; une durée composée, en jours. */
export function parsePeriod(iso: string): BillingPeriod {
  const m = /^P(\d+)([YMWD])$/.exec(iso);
  if (m) {
    const unit = ({ Y: 'year', M: 'month', W: 'week', D: 'day' } as const)[m[2] as 'Y' | 'M' | 'W' | 'D'];
    return { unit, count: Number(m[1]) };
  }
  return { unit: 'day', count: periodDays(iso) };
}

/** Période de facturation en toutes lettres, pour « 24,00 € / an ». */
export function periodLabel(iso: string): string {
  return tr().plus.period(parsePeriod(iso));
}

function isFree(p: PricingPhaseLike) {
  return Number(p.priceAmountMicros) === 0;
}

/**
 * Choisit l'offre à vendre : celle du forfait annuel avec le plus long essai gratuit auquel le compte a droit,
 * sinon le forfait annuel seul. Null si Google Play n'a rien renvoyé d'achetable.
 */
export function pickPlusOffer(offers: readonly SubscriptionOfferLike[], basePlanId = PLUS_BASE_PLAN_ID): PlusOffer | null {
  const usable = offers.filter((o) => o.offerTokenAndroid && o.pricingPhasesAndroid?.pricingPhaseList.length);
  const onPlan = usable.filter((o) => o.basePlanIdAndroid === basePlanId);
  const candidates = (onPlan.length ? onPlan : usable).map((o) => {
    const phases = o.pricingPhasesAndroid!.pricingPhaseList;
    const recurring = phases.find((p) => p.recurrenceMode === INFINITE_RECURRING && !isFree(p)) ?? phases[phases.length - 1];
    const trial = phases.find((p) => isFree(p));
    const trialDays = trial ? periodDays(trial.billingPeriod) * Math.max(1, trial.billingCycleCount) : 0;
    return {
      offerToken: o.offerTokenAndroid!,
      trialDays,
      price: recurring.formattedPrice,
      period: recurring.billingPeriod,
    } satisfies PlusOffer;
  });
  if (!candidates.length) return null;
  return candidates.reduce((best, o) => (o.trialDays > best.trialDays ? o : best));
}

/** Abonnement en vigueur : acheté (pas en attente de paiement) et non suspendu pour défaut de paiement. */
function isActivePlus(p: PurchaseLike) {
  return p.productId === PLUS_PRODUCT_ID && p.purchaseState === 'purchased' && !p.isSuspendedAndroid;
}

/**
 * Droit à Mind the Pot+ d'après les achats que Google Play renvoie. Play n'y met que les abonnements en
 * cours (essai, période payée, délai de grâce) : un abonnement expiré, remboursé ou révoqué en disparaît.
 */
export function isPlusEntitled(purchases: readonly PurchaseLike[]): boolean {
  return purchases.some(isActivePlus);
}

/** Achat à confirmer auprès de Google Play (sinon remboursé automatiquement au bout de 3 jours). */
export function needsAcknowledgement(p: PurchaseLike): boolean {
  return isActivePlus(p) && p.isAcknowledgedAndroid !== true;
}

/** Libellé du bouton d'achat, dans la langue courante. */
export function ctaLabel(offer: Pick<PlusOffer, 'trialDays' | 'price' | 'period'>): string {
  const t = tr().plus;
  const period = parsePeriod(offer.period);
  return offer.trialDays > 0 ? t.ctaTrial(offer.trialDays, offer.price, period) : t.ctaSubscribe(offer.price, period);
}

/** Conditions affichées sous le bouton (prix, renouvellement, résiliation), exigées par Google Play. */
export function termsText(offer: Pick<PlusOffer, 'trialDays' | 'price' | 'period'>): string {
  const t = tr().plus;
  const period = parsePeriod(offer.period);
  return offer.trialDays > 0 ? t.termsTrial(offer.trialDays, offer.price, period) : t.termsNoTrial(offer.price, period);
}
