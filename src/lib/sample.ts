// Jeu d'exemple "Explorer avec des exemples" : un foyer réaliste, dates relatives à aujourd'hui.
// Créé dans la langue courante : noms des fiches du catalogue, pièces et étiquettes proposées, textes de `sample`.
import { tr } from '../i18n/index.ts';
import { effectiveInterval, makeTask } from './care.ts';
import { addDays, fromKey, type DayKey } from './dates.ts';
import { uid } from './id.ts';
import { speciesById } from './species.ts';
import type { CareLog, CareTask, CareType, Plant } from './types.ts';

interface SampleTask {
  type: CareType;
  interval: number;
  /** Échéance relative à aujourd'hui. */
  due: number;
  snoozed?: boolean;
}

interface SamplePlant {
  /** Fiche du catalogue (src/lib/species.ts) : elle donne le nom affiché. */
  species: string;
  room: string;
  location?: string;
  tags: string[];
  notes?: string;
  sitterNote?: string;
  tasks: SampleTask[];
}

/** Index des étiquettes proposées (`labels.tags`), dans l'ordre de la liste. */
const TAG = { brightLight: 0, partShade: 1, fragile: 2, petSafe: 3, filteredWater: 4, terracotta: 5, cutting: 6 } as const;

/** Le foyer d'exemple, lu dans la langue courante. */
function samples(): SamplePlant[] {
  const t = tr();
  const rooms = t.labels.rooms;
  const tag = (...keys: (keyof typeof TAG)[]) => keys.map((k) => t.labels.tags[TAG[k]]);
  const s = t.sample;
  return [
    {
      species: 'monstera',
      room: rooms.living,
      location: s.monstera.location,
      tags: tag('brightLight', 'terracotta'),
      notes: s.monstera.notes,
      sitterNote: s.monstera.sitterNote,
      tasks: [
        { type: 'water', interval: 10, due: 0 },
        { type: 'fertilize', interval: 30, due: 20 },
        { type: 'rotate', interval: 14, due: 6 },
        { type: 'repot', interval: 365, due: 130 },
      ],
    },
    {
      species: 'ficus-lyrata',
      room: rooms.living,
      location: s.ficusLyrata.location,
      tags: tag('fragile'),
      sitterNote: s.ficusLyrata.sitterNote,
      tasks: [
        { type: 'water', interval: 12, due: -2 },
        { type: 'rotate', interval: 14, due: 9 },
      ],
    },
    {
      species: 'calathea',
      room: rooms.bedroom,
      tags: tag('petSafe', 'filteredWater'),
      sitterNote: s.calathea.sitterNote,
      tasks: [
        { type: 'water', interval: 7, due: 4 },
        { type: 'mist', interval: 3, due: -1 },
      ],
    },
    {
      species: 'pothos',
      room: rooms.kitchen,
      tags: tag('cutting'),
      sitterNote: s.pothos.sitterNote,
      tasks: [
        { type: 'water', interval: 9, due: 2 },
        { type: 'prune', interval: 90, due: 40 },
      ],
    },
    {
      species: 'pilea',
      room: rooms.office,
      tags: tag('brightLight'),
      sitterNote: s.pilea.sitterNote,
      tasks: [
        { type: 'water', interval: 7, due: 5 },
        { type: 'rotate', interval: 7, due: 3 },
      ],
    },
    {
      species: 'zamioculcas',
      room: rooms.living,
      tags: tag('partShade'),
      sitterNote: s.zamioculcas.sitterNote,
      tasks: [{ type: 'water', interval: 14, due: 2, snoozed: true }],
    },
    {
      species: 'sansevieria',
      room: rooms.bedroom,
      tags: tag('partShade'),
      sitterNote: s.sansevieria.sitterNote,
      tasks: [{ type: 'water', interval: 21, due: 11 }],
    },
    {
      species: 'orchidee',
      room: rooms.kitchen,
      tags: tag('fragile'),
      sitterNote: s.orchid.sitterNote,
      tasks: [
        { type: 'water', interval: 10, due: 6 },
        { type: 'mist', interval: 4, due: 1 },
      ],
    },
    {
      species: 'fougere-boston',
      room: rooms.office,
      tags: tag('partShade'),
      tasks: [
        { type: 'water', interval: 4, due: 1 },
        { type: 'mist', interval: 2, due: 0 },
      ],
    },
  ];
}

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

  for (const s of samples()) {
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
      name: speciesById(s.species)!.name,
      species: s.species,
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
    { id: uid('l'), plantId: monstera.id, type: 'water', kind: 'snoozed', date: addDays(today, -12), at: atOn(addDays(today, -12), 1), snoozeDays: 2, note: tr().care.stillMoistNote, intervalAfter: 10 },
    { id: uid('l'), plantId: monstera.id, type: 'water', kind: 'done', date: addDays(today, -24), at: atOn(addDays(today, -24), 3), intervalAfter: 9 },
  );
  return { plants, logs };
}
