// Settings screen (en). Same shape as ../fr/settings.ts.
import type { Dict } from '../fr/index.ts';

export default {
  title: 'Settings',

  reminders: {
    header: 'Calm reminders',
    grouped: 'Combined notification',
    off: 'Off: nothing rings',
    twicePerDay: 'Up to 2 notifications a day: morning, and evening if needed',
    oncePerDay: 'Just 1 notification a day, at most',
    hour: 'Hour',
    minutes: 'Minutes',
    hourValue: (h: string) => h,
    minuteValue: (m: string) => `${m} min`,
    evening: 'Evening reminder',
    eveningSubtitle: "Only if some of today's care is still left",
    eveningHour: 'Evening time',
    eveningHourA11y: 'Evening reminder time',
    seasonal: 'Seasonal adjustment',
    seasonalSubtitle: 'Stretches intervals in winter (+30%), shortens them a little in summer and pauses fertilizer',
    blockedTitle: 'Notifications blocked',
    blockedBody: 'Allow notifications for Mind the Pot in Android settings to get the morning reminder.',
    later: 'Later',
    openSettings: 'Open settings',
  },

  appearance: {
    header: 'Appearance',
    theme: 'Theme',
    themeAuto: 'Auto',
    themeLight: 'Light',
    themeDark: 'Dark',
    accent: 'Accent color',
    accentA11y: (name: string) => `${name} accent`,
    accents: {
      sarcelle: 'Teal',
      sauge: 'Sage',
      prune: 'Plum',
      ocre: 'Ochre',
      nuit: 'Night',
    },
    language: 'Language',
    languageSystem: (name: string) => `Phone language (${name})`,
  },

  sharing: {
    header: 'Sharing & household',
    sitter: 'Plant sitter mode',
    sitterSubtitle: 'PIN-protected link, no account needed',
    household: 'Shared household & Mind the Pot+',
    householdSubtitle: 'Household sharing in the works',
  },

  ads: {
    header: 'Ads & privacy',
    plusActive: 'Mind the Pot+ active',
    plusActiveSubtitle: 'No ads · Manage your subscription in Google Play',
    plusSimulated: 'Mind the Pot+ simulated',
    plusSimulatedSubtitle: 'Dev build: no ads',
    removeAds: 'Remove ads',
    removeAdsSubtitle: 'With Mind the Pot+',
    adPrivacy: 'Ad privacy',
    adPrivacySubtitle: 'Review or withdraw your consent',
    privacyPolicy: 'Privacy policy',
    privacyPolicySubtitle: 'What the app keeps, and what it sends',
  },

  dev: {
    header: 'Development',
    simulatePlus: 'Simulate Mind the Pot+',
    simulatePlusSubtitle: 'Dev build only: turns off all ads',
    showInterstitial: 'Show the test interstitial',
    showInterstitialSubtitle: 'Without waiting for the ad pacing',
    interstitialNotLoaded: 'Interstitial not loaded yet',
    resetConsent: 'Reset ad consent',
    resetConsentSubtitle: 'The form comes back on next launch',
    consentReset: 'Consent cleared: restart the app',
  },

  data: {
    header: 'Data',
    samples: 'Add example plants',
    samplesSubtitle: 'To explore the app with a sample home',
    samplesAdded: 'Example plants added',
    reset: 'Erase everything',
    resetSubtitle: (n: number) => `${n} plant${n === 1 ? '' : 's'} · stored only on this phone`,
    resetConfirmTitle: 'Erase everything?',
    resetConfirmBody: "All your plants, reminders and history will be deleted from this phone. This can't be undone.",
    resetConfirm: 'Erase everything',
  },

  footer: (version: string) => `Mind the Pot ${version} · free, for the life of your plants`,
} satisfies Dict['settings'];
