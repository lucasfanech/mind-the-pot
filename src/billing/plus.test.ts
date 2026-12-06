import assert from 'node:assert/strict';
import { test } from 'node:test';

import { setLang } from '../i18n/index.ts';
import {
  ctaLabel,
  isPlusEntitled,
  needsAcknowledgement,
  periodDays,
  parsePeriod,
  periodLabel,
  pickPlusOffer,
  PLUS_PRODUCT_ID,
  termsText,
  type PricingPhaseLike,
  type SubscriptionOfferLike,
} from './plus.ts';

const yearly: PricingPhaseLike = {
  billingPeriod: 'P1Y',
  formattedPrice: '24,00 €',
  priceAmountMicros: '24000000',
  billingCycleCount: 0,
  recurrenceMode: 1,
};
const trial14: PricingPhaseLike = {
  billingPeriod: 'P2W',
  formattedPrice: 'Gratuit',
  priceAmountMicros: '0',
  billingCycleCount: 1,
  recurrenceMode: 2,
};

const basePlan: SubscriptionOfferLike = {
  basePlanIdAndroid: 'annuel',
  offerTokenAndroid: 'token-base',
  pricingPhasesAndroid: { pricingPhaseList: [yearly] },
};
const trialOffer: SubscriptionOfferLike = {
  basePlanIdAndroid: 'annuel',
  offerTokenAndroid: 'token-essai',
  pricingPhasesAndroid: { pricingPhaseList: [trial14, yearly] },
};

test('periodDays lit les durées ISO 8601 de Google Play', () => {
  assert.equal(periodDays('P14D'), 14);
  assert.equal(periodDays('P2W'), 14);
  assert.equal(periodDays('P1Y'), 365);
  assert.equal(periodDays('P1M'), 30);
  assert.equal(periodDays('nimporte'), 0);
});

test("parsePeriod garde l'unité des périodes simples, et compte en jours les durées composées", () => {
  assert.deepEqual(parsePeriod('P1Y'), { unit: 'year', count: 1 });
  assert.deepEqual(parsePeriod('P3M'), { unit: 'month', count: 3 });
  assert.deepEqual(parsePeriod('P1W'), { unit: 'week', count: 1 });
  assert.deepEqual(parsePeriod('P10D'), { unit: 'day', count: 10 });
  assert.deepEqual(parsePeriod('P1M15D'), { unit: 'day', count: 45 });
});

test('periodLabel écrit la période en toutes lettres', () => {
  assert.equal(periodLabel('P1Y'), 'an');
  assert.equal(periodLabel('P1M'), 'mois');
  assert.equal(periodLabel('P3M'), '3 mois');
  assert.equal(periodLabel('P1W'), 'semaine');
  assert.equal(periodLabel('P10D'), '10 jours');
});

test("pickPlusOffer préfère l'essai gratuit quand Google Play le propose", () => {
  const offer = pickPlusOffer([basePlan, trialOffer]);
  assert.deepEqual(offer, { offerToken: 'token-essai', trialDays: 14, price: '24,00 €', period: 'P1Y' });
});

test("pickPlusOffer vend le forfait seul à un ancien abonné (pas d'offre d'essai renvoyée)", () => {
  const offer = pickPlusOffer([basePlan]);
  assert.equal(offer?.offerToken, 'token-base');
  assert.equal(offer?.trialDays, 0);
});

test("pickPlusOffer ignore les offres d'un autre forfait de base et celles sans jeton", () => {
  const monthly: SubscriptionOfferLike = {
    basePlanIdAndroid: 'mensuel',
    offerTokenAndroid: 'token-mensuel',
    pricingPhasesAndroid: { pricingPhaseList: [{ ...trial14, billingPeriod: 'P1M' }, { ...yearly, billingPeriod: 'P1M' }] },
  };
  const broken: SubscriptionOfferLike = { basePlanIdAndroid: 'annuel', offerTokenAndroid: null, pricingPhasesAndroid: trialOffer.pricingPhasesAndroid };
  assert.equal(pickPlusOffer([monthly, broken, basePlan])?.offerToken, 'token-base');
  assert.equal(pickPlusOffer([]), null);
});

test("isPlusEntitled n'accorde Plus qu'à un abonnement acheté et non suspendu", () => {
  const ok = { productId: PLUS_PRODUCT_ID, purchaseState: 'purchased' };
  assert.equal(isPlusEntitled([ok]), true);
  assert.equal(isPlusEntitled([]), false);
  assert.equal(isPlusEntitled([{ ...ok, purchaseState: 'pending' }]), false);
  assert.equal(isPlusEntitled([{ ...ok, isSuspendedAndroid: true }]), false);
  assert.equal(isPlusEntitled([{ ...ok, productId: 'autre' }]), false);
});

test('needsAcknowledgement repère les achats pas encore confirmés', () => {
  const p = { productId: PLUS_PRODUCT_ID, purchaseState: 'purchased' };
  assert.equal(needsAcknowledgement({ ...p, isAcknowledgedAndroid: false }), true);
  assert.equal(needsAcknowledgement({ ...p, isAcknowledgedAndroid: true }), false);
  assert.equal(needsAcknowledgement({ ...p, purchaseState: 'pending', isAcknowledgedAndroid: false }), false);
});

test('libellés du bouton et conditions', () => {
  const withTrial = pickPlusOffer([trialOffer])!;
  assert.equal(ctaLabel(withTrial), 'Essayer 14 jours · puis 24,00 € / an');
  assert.match(termsText(withTrial), /^14 jours gratuits, puis 24,00 € par an, renouvelé automatiquement\./);
  const noTrial = pickPlusOffer([basePlan])!;
  assert.equal(ctaLabel(noTrial), "S'abonner · 24,00 € / an");
  assert.match(termsText(noTrial), /Résiliable à tout moment/);
});

test('libellés du bouton et conditions en anglais (le prix reste celui formaté par Google Play)', () => {
  const withTrial = pickPlusOffer([trialOffer])!;
  const noTrial = pickPlusOffer([basePlan])!;
  setLang('en');
  try {
    assert.equal(ctaLabel(withTrial), 'Try 14 days free · then 24,00 €/year');
    assert.equal(
      termsText(withTrial),
      '14 days free, then 24,00 € per year, renews automatically. Cancel in Google Play before the trial ends to pay nothing.',
    );
    assert.equal(ctaLabel(noTrial), 'Subscribe · 24,00 €/year');
    assert.equal(termsText(noTrial), '24,00 € per year, renews automatically. Cancel anytime in Google Play.');
    assert.equal(termsText({ ...noTrial, period: 'P3M' }), '24,00 € every 3 months, renews automatically. Cancel anytime in Google Play.');
    assert.equal(periodLabel('P1M'), 'month');
  } finally {
    setLang('fr');
  }
});
