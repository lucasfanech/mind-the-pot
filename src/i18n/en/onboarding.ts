import type { Dict } from '../fr/index.ts';

export default {
  stepOf: (current: number, total: number) => `Step ${current} of ${total}`,
  skip: 'Skip',

  checkSoil: 'Check the soil',
  notRigid: 'Instead of a strict schedule',
  headline: 'A calm rhythm that learns from your plants.',
  body: 'Soil still damp? Push it back with one tap: Mind the Pot adjusts the next reminder for you. No guilt, just one notification a day.',
  freeTitle: 'Free for the life of your plants',
  freeBody: 'Unlimited plants · No account needed',
  addFirst: 'Add my first plant',
  explore: 'Explore with examples',

  now: 'Now',
  previewMany: 'Good morning! 3 plants would love you to check their soil today.',
  previewOne: 'Good morning! Your plant would love you to check its soil today.',
  notifHeadline: 'Just one notification, in the morning.',
  notifBody: (time: string) =>
    `Mind the Pot bundles everything that's due into a single reminder at ${time}. No alert per plant, never an "URGENT". You can change the time in settings.`,
  enable: 'Turn on the morning reminder',
  later: 'Maybe later',
} satisfies Dict['onboarding'];
