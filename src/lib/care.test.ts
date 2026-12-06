import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  calendarEntries,
  completeTask,
  defaultSnoozeDays,
  dueItems,
  effectiveInterval,
  groupedNotificationBody,
  isOutOfSeason,
  isPaused,
  makeTask,
  plantsDueOn,
  recomputeFromLogs,
  resumeAfterPause,
  seasonLabel,
  seasonOf,
  snoozeTask,
} from './care.ts';
import { addDays, diffDays, formatDue, formatInterval } from './dates.ts';
import { setHemisphere } from './hemisphere.ts';
import type { CareLog, Plant } from './types.ts';

const SPRING = '2026-04-10';
const WINTER = '2026-12-04';

function plant(id: string, name: string, tasks: Plant['tasks']): Plant {
  return { id, name, room: 'Salon', tags: [], createdAt: '', tasks, photos: [] };
}

test('dates: diff et ajout de jours franchissent les mois', () => {
  assert.equal(addDays('2026-11-29', 5), '2026-12-04');
  assert.equal(diffDays('2026-11-29', '2026-12-04'), 5);
  assert.equal(diffDays('2026-12-04', '2026-12-02'), -2);
  assert.equal(formatDue('2026-12-02', '2026-12-04'), '-2 j');
  assert.equal(formatInterval(365), '12 mois');
  assert.equal(formatInterval(10), '10 j');
});

test('report "encore humide" : 10 j + 3 j → rythme 12 j (maquette 03)', () => {
  const t = makeTask('water', 10, SPRING, addDays(SPRING, -10));
  const days = defaultSnoozeDays(t, SPRING, true);
  assert.equal(days, 3);
  const s = snoozeTask(t, SPRING, days);
  assert.equal(s.interval, 12);
  assert.equal(s.nextDue, addDays(SPRING, 3));
  assert.equal(s.snoozeCount, 1);
});

test('reports répétés : le rythme plafonne à 3× le rythme de départ', () => {
  let t = makeTask('water', 5, SPRING, addDays(SPRING, -5));
  for (let i = 0; i < 20; i++) t = snoozeTask(t, t.nextDue, 7);
  assert.equal(t.interval, 15);
});

test('vérifiée en avance, une terre humide ne change ni le rythme ni l\'échéance', () => {
  const t = makeTask('water', 10, SPRING, addDays(SPRING, -5));
  assert.equal(t.nextDue, addDays(SPRING, 5));
  const early = snoozeTask(t, SPRING, 3);
  assert.equal(early.interval, 10);
  assert.equal(early.nextDue, addDays(SPRING, 5));
  assert.equal(early.snoozeCount, 0);
  // Un report plus long que l'échéance prévue la repousse, sans toucher au rythme.
  assert.equal(snoozeTask(t, SPRING, 7).nextDue, addDays(SPRING, 7));
  assert.equal(snoozeTask(t, SPRING, 7).interval, 10);
});

test("arrosage : le rythme apprend de l'intervalle observé", () => {
  const t = makeTask('water', 10, SPRING, addDays(SPRING, -7));
  // Terre sèche dès 7 jours → le rythme raccourcit doucement.
  const done = completeTask(t, SPRING, true);
  assert.equal(done.interval, 9);
  assert.equal(done.lastDone, SPRING);
  assert.equal(done.nextDue, addDays(SPRING, 9));
});

test("hiver : l'intervalle effectif est allongé de 30 % et l'engrais est en pause", () => {
  const water = makeTask('water', 10, WINTER, addDays(WINTER, -13));
  assert.equal(effectiveInterval(water, WINTER, true), 13);
  assert.equal(effectiveInterval(water, WINTER, false), 10);
  // 13 jours observés en hiver = 10 jours "hors saison" : le rythme ne bouge pas.
  assert.equal(completeTask(water, WINTER, true).interval, 10);
  // Une plante ajoutée en hiver avec un dernier arrosage connu suit déjà le rythme d'hiver.
  assert.equal(makeTask('water', 10, WINTER, addDays(WINTER, -2)).nextDue, addDays(WINTER, 11));
  assert.equal(makeTask('water', 10, WINTER, addDays(WINTER, -2), true, false).nextDue, addDays(WINTER, 8));
  const fert = makeTask('fertilize', 30, WINTER);
  assert.equal(isPaused(fert, WINTER, true), true);
  assert.equal(isPaused(fert, SPRING, true), false);
});

test("un soin saisi après coup plus ancien que le dernier ne change rien", () => {
  const t = makeTask('water', 10, SPRING, addDays(SPRING, -2));
  assert.deepEqual(completeTask(t, addDays(SPRING, -5), true), t);
});

test('échéances du jour, retards et à venir', () => {
  const p1 = plant('a', 'Monstera', [makeTask('water', 10, SPRING, addDays(SPRING, -10))]);
  const p2 = plant('b', 'Ficus', [makeTask('water', 12, SPRING, addDays(SPRING, -14))]);
  const p3 = plant('c', 'Pothos', [makeTask('water', 9, SPRING, addDays(SPRING, -7))]);
  const items = dueItems([p1, p2, p3], SPRING, true, 7);
  assert.deepEqual(
    items.map((i) => [i.plant.name, i.status, i.delta]),
    [
      ['Ficus', 'overdue', -2],
      ['Monstera', 'today', 0],
      ['Pothos', 'upcoming', 2],
    ],
  );
  assert.equal(dueItems([p1, p2, p3], SPRING, true).length, 2);
});

test('notification groupée : une seule phrase pour plusieurs plantes', () => {
  const p1 = plant('a', 'Monstera', [makeTask('water', 10, SPRING, addDays(SPRING, -10))]);
  const p2 = plant('b', 'Ficus', [makeTask('water', 12, SPRING, addDays(SPRING, -14))]);
  const p3 = plant('c', 'Calathea', [makeTask('mist', 3, SPRING, addDays(SPRING, -3))]);
  const due = plantsDueOn([p1, p2, p3], SPRING, true);
  assert.equal(due.length, 3);
  assert.equal(groupedNotificationBody(due), 'Vérifie la terre de ta Monstera et de 2 autres plantes.');
  assert.equal(groupedNotificationBody([]), null);
});

test('calendrier : retard sur sa date, projection future, report et historique', () => {
  const late = makeTask('water', 12, SPRING, addDays(SPRING, -14));
  const snoozed = snoozeTask(makeTask('water', 10, SPRING, addDays(SPRING, -10)), SPRING, 3);
  const plants = [plant('a', 'Ficus', [late]), plant('b', 'Monstera', [snoozed])];
  const logs: CareLog[] = [
    { id: '1', plantId: 'b', type: 'water', kind: 'snoozed', date: SPRING, at: '' },
    { id: '2', plantId: 'a', type: 'water', kind: 'done', date: addDays(SPRING, -14), at: '' },
  ];
  const map = calendarEntries(plants, logs, addDays(SPRING, -20), addDays(SPRING, 20), SPRING, true);
  assert.equal(map.get(addDays(SPRING, -2))?.[0].status, 'overdue');
  assert.equal(map.get(addDays(SPRING, -14))?.[0].status, 'done');
  assert.equal(map.get(SPRING)?.[0].status, 'postponed');
  assert.equal(map.get(addDays(SPRING, 3))?.[0].status, 'postponed');
  // Ficus : fait aujourd'hui (projection) → prochaine occurrence dans 12 j.
  assert.ok(map.get(addDays(SPRING, 12))?.some((e) => e.plantName === 'Ficus' && e.status === 'todo'));
});

test("suppression d'une entrée : la tâche revient au soin précédent", () => {
  const t = completeTask(makeTask('water', 10, SPRING, addDays(SPRING, -10)), SPRING, true);
  const logs: CareLog[] = [{ id: '1', plantId: 'a', type: 'water', kind: 'done', date: addDays(SPRING, -10), at: '' }];
  const back = recomputeFromLogs(t, logs, SPRING, true);
  assert.equal(back.lastDone, addDays(SPRING, -10));
  assert.equal(back.nextDue, addDays(SPRING, -10 + t.interval));
});

test('récolte : en pause hors de ses mois actifs, toute l’année sans fiche', () => {
  const tomato = makeTask('harvest', 3, SPRING, undefined, true, true, [7, 10]);
  assert.equal(isPaused(tomato, SPRING, true), true);
  assert.equal(isPaused(tomato, '2026-08-15', true), false);
  assert.equal(isPaused(makeTask('harvest', 7, SPRING), WINTER, true), false);
  // Une plage qui chevauche la fin d'année.
  assert.equal(isPaused(makeTask('harvest', 7, SPRING, undefined, true, true, [11, 2]), '2027-01-10', true), false);
});

test('après une pause, le soin reprend au premier jour actif au lieu d’être en retard', () => {
  const tomato = { ...makeTask('harvest', 3, SPRING, undefined, true, true, [7, 10]), nextDue: '2026-04-13' };
  const resumed = resumeAfterPause(tomato, '2026-07-05', true);
  assert.equal(resumed.nextDue, '2026-07-01');
  // Encore hors saison : rien ne change.
  assert.equal(resumeAfterPause(tomato, '2026-06-20', true), tomato);
  // Engrais en pause l'hiver : l'échéance de décembre reprend le 1er mars.
  const fert = { ...makeTask('fertilize', 30, SPRING), nextDue: '2026-12-10' };
  assert.equal(resumeAfterPause(fert, '2027-03-04', true).nextDue, '2027-03-01');
  // Simple retard sans pause : on n'y touche pas.
  const late = { ...makeTask('water', 10, SPRING), nextDue: addDays(SPRING, -3) };
  assert.equal(resumeAfterPause(late, SPRING, true), late);
});

test('hémisphère sud : hiver en juillet, été en décembre, engrais en pause en juillet et pas en janvier', () => {
  const JULY = '2026-07-15';
  const JANUARY = '2027-01-15';
  // Au nord (par défaut) : rien ne change.
  assert.equal(seasonOf(JULY), 'summer');
  assert.equal(seasonOf(WINTER), 'winter');
  setHemisphere('south');
  try {
    assert.equal(seasonOf(JULY), 'winter');
    assert.equal(seasonOf(WINTER), 'summer');
    assert.equal(seasonOf(JANUARY), 'summer');
    assert.equal(seasonOf(SPRING), 'mid');
    assert.equal(seasonOf(JULY, 'north'), 'summer');
    // Libellé de l'écran Aujourd'hui en décembre : l'été, pas l'hiver.
    assert.equal(seasonLabel(WINTER, true), 'Été (+15 %)');
    assert.equal(seasonLabel(JULY, true), 'Hiver (-30 %)');

    // Rythme d'arrosage : +30 % en juillet, un peu plus court en janvier.
    const water = makeTask('water', 10, JULY, addDays(JULY, -2));
    assert.equal(effectiveInterval(water, JULY, true), 13);
    assert.equal(effectiveInterval(water, JANUARY, true), 9);

    const fert = makeTask('fertilize', 30, SPRING);
    assert.equal(isPaused(fert, JULY, true), true);
    assert.equal(isPaused(fert, JANUARY, true), false);
    assert.equal(isPaused(fert, JULY, false), false);
    // La pause d'hiver (juin → août) reprend le 1er septembre.
    assert.equal(resumeAfterPause({ ...fert, nextDue: '2026-06-10' }, '2026-09-04', true).nextDue, '2026-09-01');

    // Récolte des tomates (juillet → octobre au catalogue) : de janvier à avril au sud.
    const tomato = makeTask('harvest', 3, SPRING, undefined, true, true, [7, 10]);
    assert.equal(isOutOfSeason(tomato, '2026-08-15'), true);
    assert.equal(isPaused(tomato, '2027-02-15', true), false);
    assert.equal(isPaused(tomato, '2027-04-30', true), false);
    assert.equal(isPaused(tomato, '2027-05-01', true), true);
  } finally {
    setHemisphere('north');
  }
});
