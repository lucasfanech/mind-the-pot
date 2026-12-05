// Pflege, Jahreszeiten und Benachrichtigungen (de).
import type { Dict } from '../fr/index.ts';

export default {
  labels: {
    water: 'Gießen',
    fertilize: 'Düngen',
    mist: 'Besprühen',
    rotate: 'Drehen',
    prune: 'Schneiden',
    repot: 'Umtopfen',
    harvest: 'Ernten',
  },
  done: {
    water: 'Gegossen',
    fertilize: 'Gedüngt',
    mist: 'Besprüht',
    rotate: 'Zum Licht gedreht',
    prune: 'Geschnitten',
    repot: 'Umgetopft',
    harvest: 'Geerntet',
  },
  stillMoistNote: 'Erde noch feucht',
  seasonWinter: 'Winter (-30 %)',
  seasonSummer: 'Sommer (+15 %)',
  notif: {
    channelName: 'Tägliche Erinnerung',
    channelDescription: 'Eine gebündelte Benachrichtigung am Morgen, auf Wunsch auch am Abend',
    morningTitle: 'Mind the Pot',
    morningTitleMany: (n: number) => (n === 1 ? 'Hallo! 1 Pflanze wartet auf dich' : `Hallo! ${n} Pflanzen warten auf dich`),
    eveningTitle: 'Kleine Erinnerung am Abend',
    checkOne: (plant: string) => `Prüf mal die Erde bei ${plant}. Noch feucht? Dann verschieben wir einfach.`,
    /** `care` bleibt großgeschrieben (Substantiv). */
    careOne: (plant: string, care: string) => `${plant}: ${care} steht heute an.`,
    checkMany: (plant: string, others: number) =>
      `Prüf mal die Erde bei ${plant} und ${others === 1 ? 'einer weiteren Pflanze' : `${others} weiteren Pflanzen`}.`,
    careMany: (n: number) =>
      n === 1 ? 'Hallo! 1 Pflanze freut sich heute über etwas Pflege.' : `Hallo! ${n} Pflanzen freuen sich heute über etwas Pflege.`,
    eveningCheckOne: (plant: string) => `Die Erde bei ${plant} wurde heute noch nicht geprüft. Dauert nur zwei Sekunden.`,
    eveningCareOne: (plant: string, care: string) => `${plant}: ${care} steht heute noch an. Du kannst es auch verschieben.`,
    eveningMany: (n: number) =>
      `Heute ${n === 1 ? 'wartet noch 1 Pflanze' : `warten noch ${n} Pflanzen`} auf einen Blick. Kein Stress: Verschieben ist auch eine Antwort.`,
  },
} satisfies Dict['care'];
