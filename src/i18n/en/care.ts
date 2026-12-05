// Care types, seasons and notifications (en).
import type { Dict } from '../fr/index.ts';

export default {
  labels: {
    water: 'Watering',
    fertilize: 'Fertilizer',
    mist: 'Misting',
    rotate: 'Rotation',
    prune: 'Pruning',
    repot: 'Repotting',
    harvest: 'Harvest',
  },
  done: {
    water: 'Watered',
    fertilize: 'Fertilized',
    mist: 'Misted',
    rotate: 'Turned toward the light',
    prune: 'Pruned',
    repot: 'Repotted',
    harvest: 'Harvested',
  },
  stillMoistNote: 'Soil still moist',
  seasonWinter: 'Winter (-30%)',
  seasonSummer: 'Summer (+15%)',
  notif: {
    channelName: 'Daily reminder',
    channelDescription: 'One combined notification in the morning, plus one in the evening if you choose',
    morningTitle: 'Mind the Pot',
    morningTitleMany: (n: number) => (n === 1 ? 'Hi! 1 plant is waiting for you' : `Hi! ${n} plants are waiting for you`),
    eveningTitle: 'A gentle evening reminder',
    checkOne: (plant: string) => `Check the soil of your ${plant}. Still moist? No worries, we'll push it back.`,
    careOne: (plant: string, care: string) => `${plant}: ${care.toLowerCase()} due today.`,
    checkMany: (plant: string, others: number) =>
      `Check the soil of your ${plant} and ${others === 1 ? 'one other plant' : `${others} other plants`}.`,
    careMany: (n: number) => (n === 1 ? 'Hi! 1 plant would love a little care today.' : `Hi! ${n} plants would love a little care today.`),
    eveningCheckOne: (plant: string) => `The soil of your ${plant} hasn't been checked yet today. It only takes two seconds.`,
    eveningCareOne: (plant: string, care: string) => `${plant}: ${care.toLowerCase()} still to do today. You can also postpone it.`,
    eveningMany: (n: number) =>
      `${n === 1 ? '1 plant still needs' : `${n} plants still need`} a look today. No pressure: postponing is an answer too.`,
  },
} satisfies Dict['care'];
