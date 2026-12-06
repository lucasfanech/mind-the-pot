// Mind the Pot+ subscription (en). Same shape as ../fr/plus.ts. Prices come from Google Play, already formatted.
import type { BillingPeriod } from '../../billing/plus.ts';
import type { Dict } from '../fr/index.ts';

const days = (n: number) => `${n} day${n === 1 ? '' : 's'}`;

/** After a slash: "year", "3 months", "week", "10 days". */
function unit(p: BillingPeriod): string {
  const one = { year: 'year', month: 'month', week: 'week', day: 'day' }[p.unit];
  return p.count === 1 ? one : `${p.count} ${one}s`;
}

/** "per year", "every 3 months". */
const every = (p: BillingPeriod) => (p.count === 1 ? `per ${unit(p)}` : `every ${unit(p)}`);

export default {
  headline: 'Everything you need to keep your plants alive stays free.',
  intro: 'No artificial plant limit, no locked reminders. Mind the Pot+ removes all ads and funds the future of the app.',
  freeTitle: 'Free forever',
  freeList: 'Unlimited plants · All care types · Adaptive calendar · History · Plant sitter mode',
  freeAds: 'With a few discreet ads, never in the middle of care.',
  includedTitle: 'Included in Mind the Pot+',
  noAds: 'No ads at all: no banners, no videos',
  upcomingTitle: 'In the works, not available yet',
  upcoming: {
    photoId: 'Photo identification',
    diagnosis: 'Disease diagnosis',
    luxmeter: 'Built-in light meter',
    sharing: 'Real-time household sharing',
  },
  active: 'Mind the Pot+ is active: no ads',
  simulated: 'Mind the Pot+ simulated (dev): no ads',
  manage: 'Manage my subscription',
  pendingNote: 'Payment pending: Mind the Pot+ will turn on as soon as Google Play confirms it.',
  opening: 'Opening Google Play…',
  searching: 'Searching…',
  restore: 'Restore purchases',
  freeVersion: 'Free version',
  restored: 'Subscription restored: no more ads',
  noneFound: "No Mind the Pot+ subscription on this phone's Google account",
  restoreFailed: "Google Play isn't responding. Try again later.",
  unavailableDevice: "Google Play purchases aren't available on this device (no Play Store or no Google account).",

  fallbackPrice: '€24',
  period: (p: BillingPeriod) => unit(p),
  ctaTrial: (trialDays: number, price: string, p: BillingPeriod) => `Try ${days(trialDays)} free · then ${price}/${unit(p)}`,
  ctaSubscribe: (price: string, p: BillingPeriod) => `Subscribe · ${price}/${unit(p)}`,
  termsTrial: (trialDays: number, price: string, p: BillingPeriod) =>
    `${days(trialDays)} free, then ${price} ${every(p)}, renews automatically. Cancel in Google Play before the trial ends to pay nothing.`,
  termsNoTrial: (price: string, p: BillingPeriod) => `${price} ${every(p)}, renews automatically. Cancel anytime in Google Play.`,

  toastPending: 'Payment pending: Mind the Pot+ will turn on as soon as Google Play confirms it',
  toastWelcome: 'Welcome to Mind the Pot+: no more ads',
  toastAlreadyActive: 'Your Mind the Pot+ subscription is already active',
  errorNetwork: "Google Play isn't responding. Check your connection and try again.",
  unavailable: 'Subscription unavailable right now. Try again later.',
  errorBillingUnavailable: "Google Play purchases aren't available on this device.",
  errorFailed: "The purchase didn't go through. Try again later.",
} satisfies Dict['plus'];
