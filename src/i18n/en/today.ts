// Today screen, care hints and care toasts (en).
import type { Dict } from '../fr/index.ts';

const days = (n: number) => (n === 1 ? '1 day' : `${n} days`);
const inDays = (n: number) => (n === 1 ? 'tomorrow' : `in ${n} days`);
const adjusted = (interval?: string) => (interval ? ` (rhythm adjusted to ${interval})` : '');

export default {
  title: 'Today',
  addPlant: 'Add a plant',
  checkNow: 'Check now',
  plantCount: (n: number) => (n === 1 ? '1 plant' : `${n} plants`),
  overdue: 'A little late',
  upcoming: 'Coming up this week',
  pastCare: '+ Log past care',
  nothingUpcoming: 'Nothing planned for the next 7 days.',
  seeMore: (n: number) => `See ${n} more in the calendar`,
  hero: {
    todo: 'To do',
    stillMoist: 'Still moist',
    snooze: 'Postpone',
    dryWatered: 'Dry, watered',
    done: 'Done',
  },
  plannedAgo: (n: number) => (n === 1 ? 'Due yesterday' : `Due ${n} days ago`),
  rhythm: (interval: string) => `Every ${interval}`,
  hints: {
    water: 'Check the top 2 cm of soil: if it feels dry, water gently.',
    mist: 'Mist the leaves in the morning with room-temperature water.',
    fertilize: 'Mix the fertilizer into the watering water, at half strength if unsure.',
    rotate: 'Give the pot a quarter turn so the plant grows straight.',
    prune: 'Remove dry or damaged leaves with clean scissors.',
    repot: 'Move it to a pot 2–3 cm wider, with fresh potting mix.',
    harvest: 'Pick what is ripe, ideally in the morning: the plant keeps producing.',
  },
  actions: {
    water: 'Check the soil',
    mist: 'Mist',
    fertilize: 'Fertilizer',
    rotate: 'Turn the pot',
    prune: 'Prune',
    repot: 'Repot',
    harvest: 'Harvest',
  },
  toast: {
    done: 'Care logged · Rhythm kept',
    doneNext: (done: string, n: number) => `${done} · next reminder ${inDays(n)}`,
    snoozedWater: (n: number, interval?: string) =>
      `Got it, we'll let the soil breathe. Next check ${inDays(n)}${adjusted(interval)}.`,
    snoozed: (n: number, interval?: string) => `Postponed by ${days(n)}${adjusted(interval)}.`,
  },
} satisfies Dict['today'];
