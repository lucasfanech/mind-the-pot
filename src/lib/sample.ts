// Jeu d'exemple "Explorer avec des exemples" : un foyer réaliste, dates relatives à aujourd'hui.
import { effectiveInterval, makeTask } from './care.ts';
import { addDays, fromKey, type DayKey } from './dates.ts';
import { uid } from './id.ts';
import type { CareLog, CareTask, CareType, Plant } from './types.ts';

interface SampleTask {
  type: CareType;
  interval: number;
  /** Échéance relative à aujourd'hui. */
  due: number;
  snoozed?: boolean;
}

interface SamplePlant {
  name: string;
  room: string;
  location?: string;
  tags: string[];
  notes?: string;
  sitterNote?: string;
  tasks: SampleTask[];
}

const SAMPLES: SamplePlant[] = [
  {
    name: 'Monstera Deliciosa',
    room: 'Salon',
    location: 'Fenêtre est',
    tags: ['Lumière vive', 'Pot terre cuite'],
    notes: 'Aime bien sécher sur les 2 premiers centimètres. Tuteur en fibre de coco installé en septembre.',
    sitterNote: "1 verre d'eau si terre sèche",
    tasks: [
      { type: 'water', interval: 10, due: 0 },
      { type: 'fertilize', interval: 30, due: 20 },
      { type: 'rotate', interval: 14, due: 6 },
      { type: 'repot', interval: 365, due: 130 },
    ],
  },
  {
    name: 'Ficus Lyrata',
    room: 'Salon',
    location: 'Près du canapé',
    tags: ['Fragile'],
    sitterNote: "Ne pas déplacer · 1 verre d'eau si terre sèche",
    tasks: [
      { type: 'water', interval: 12, due: -2 },
      { type: 'rotate', interval: 14, due: 9 },
    ],
  },
  {
    name: 'Calathea Orbifolia',
    room: 'Chambre',
    tags: ['Sans animaux', 'Eau filtrée'],
    sitterNote: 'Brumiser les feuilles · eau filtrée',
    tasks: [
      { type: 'water', interval: 7, due: 4 },
      { type: 'mist', interval: 3, due: -1 },
    ],
  },
  {
    name: 'Pothos doré',
    room: 'Cuisine',
    tags: ['Bouture'],
    sitterNote: 'Arroser si les feuilles ramollissent',
    tasks: [
      { type: 'water', interval: 9, due: 2 },
      { type: 'prune', interval: 90, due: 40 },
    ],
  },
  {
    name: 'Pilea Peperomioides',
    room: 'Bureau',
    tags: ['Lumière vive'],
    sitterNote: 'Un demi-verre si terre sèche',
    tasks: [
      { type: 'water', interval: 7, due: 5 },
      { type: 'rotate', interval: 7, due: 3 },
    ],
  },
  {
    name: 'Zamioculcas',
    room: 'Salon',
    tags: ['Mi-ombre'],
    sitterNote: "Pas d'eau sauf terre très sèche",
    tasks: [{ type: 'water', interval: 14, due: 2, snoozed: true }],
  },
  {
    name: 'Sansevieria',
    room: 'Chambre',
    tags: ['Mi-ombre'],
    sitterNote: "Pas d'eau pendant la garde",
    tasks: [{ type: 'water', interval: 21, due: 11 }],
  },
  {
    name: 'Orchidée Phalaenopsis',
    room: 'Cuisine',
    tags: ['Fragile'],
    sitterNote: 'Tremper le pot 10 min si racines grises',
    tasks: [
      { type: 'water', interval: 10, due: 6 },
      { type: 'mist', interval: 4, due: 1 },
    ],
  },
  {
    name: 'Fougère de Boston',
    room: 'Bureau',
    tags: ['Mi-ombre'],
    tasks: [
      { type: 'water', interval: 4, due: 1 },
      { type: 'mist', interval: 2, due: 0 },
    ],
  },
];

const SAMPLE_TIMES: [number, number][] = [[8, 10], [8, 45], [19, 20], [7, 55], [12, 30], [18, 5], [9, 15]];

/** Horodatage plausible le jour `day` (matin ou soir), pour que l'historique affiche une heure crédible. */
function atOn(day: DayKey, i: number): string {
  const [h, m] = SAMPLE_TIMES[i % SAMPLE_TIMES.length];
  const d = fromKey(day);
  d.setHours(h, m, 0, 0);
  return d.toISOString();
}

export function buildSampleData(today: DayKey): { plants: Plant[]; logs: CareLog[] } {
  const plants: Plant[] = [];
  const logs: CareLog[] = [];
  const at = new Date().toISOString();
  let n = 0;

  for (const s of SAMPLES) {
    const id = uid('p');
    const tasks: CareTask[] = s.tasks.map((t) => {
      // Dernier soin déduit du rythme de saison, pour que "arrosée il y a N j" colle à l'échéance.
      const eff = effectiveInterval(makeTask(t.type, t.interval, today), today, true);
      const lastDone = addDays(today, t.due - eff);
      const task = makeTask(t.type, t.interval, today, lastDone);
      task.nextDue = addDays(today, t.due);
      if (t.snoozed) task.snoozeCount = 1;
      logs.push({ id: uid('l'), plantId: id, type: t.type, kind: 'done', date: lastDone, at: atOn(lastDone, n++), intervalAfter: t.interval });
      if (t.snoozed) {
        logs.push({ id: uid('l'), plantId: id, type: t.type, kind: 'snoozed', date: addDays(today, -1), at: atOn(addDays(today, -1), n++), snoozeDays: 3, intervalAfter: t.interval });
      }
      return task;
    });
    plants.push({
      id,
      name: s.name,
      room: s.room,
      location: s.location,
      tags: s.tags,
      notes: s.notes,
      sitterNote: s.sitterNote,
      createdAt: at,
      tasks,
      photos: [],
    });
  }

  // Un peu d'historique pour la Monstera (maquette fiche plante).
  const monstera = plants[0];
  logs.push(
    { id: uid('l'), plantId: monstera.id, type: 'water', kind: 'snoozed', date: addDays(today, -12), at: atOn(addDays(today, -12), 1), snoozeDays: 2, note: 'Terre humide', intervalAfter: 10 },
    { id: uid('l'), plantId: monstera.id, type: 'water', kind: 'done', date: addDays(today, -24), at: atOn(addDays(today, -24), 3), intervalAfter: 9 },
  );
  return { plants, logs };
}
