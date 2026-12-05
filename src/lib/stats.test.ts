import assert from 'node:assert/strict';
import { test } from 'node:test';

import { addDays } from './dates.ts';
import { journal, learnedRhythms, overview, weekStreak, weeklyCounts } from './stats.ts';
import type { CareLog, CareType, Plant } from './types.ts';

// Vendredi 4 décembre 2026 : la semaine commence le lundi 30 novembre.
const TODAY = '2026-12-04';

let n = 0;
function log(date: string, type: CareType = 'water', kind: CareLog['kind'] = 'done', at = ''): CareLog {
  return { id: String(n++), plantId: 'a', type, kind, date, at };
}

test('bilan 30 j : soins faits, période précédente, arrosages évités, répartition', () => {
  const logs = [
    log(TODAY),
    log(addDays(TODAY, -3), 'fertilize'),
    log(addDays(TODAY, -29)),
    log(addDays(TODAY, -5), 'water', 'snoozed'),
    log(addDays(TODAY, -30)),
    log(addDays(TODAY, -59)),
    log(addDays(TODAY, -60)),
  ];
  const o = overview(logs, TODAY);
  assert.equal(o.done, 3);
  assert.equal(o.donePrev, 2);
  assert.equal(o.water, 2);
  assert.equal(o.saved, 1);
  assert.deepEqual(o.byType, [
    { type: 'water', count: 2 },
    { type: 'fertilize', count: 1 },
  ]);
});

test('soins par semaine : 12 semaines du lundi au dimanche, la plus récente en dernier', () => {
  const weeks = weeklyCounts([log(TODAY), log('2026-11-30'), log('2026-11-29'), log(addDays(TODAY, 1))], TODAY);
  assert.equal(weeks.length, 12);
  assert.equal(weeks[11].start, '2026-11-30');
  assert.equal(weeks[11].count, 2);
  assert.equal(weeks[10].count, 1);
  assert.equal(weeks[0].start, addDays('2026-11-30', -77));
});

test("série de semaines : la semaine en cours ne casse pas la série tant qu'elle n'est pas finie", () => {
  const logs = [log('2026-11-25'), log('2026-11-18'), log('2026-11-04')];
  assert.equal(weekStreak(logs, TODAY), 2);
  assert.equal(weekStreak([...logs, log('2026-12-01')], TODAY), 3);
  assert.equal(weekStreak([log('2026-11-10')], TODAY), 0);
});

test('rythmes appris et journal trié du plus récent au plus ancien', () => {
  const p = (id: string, interval: number, base: number): Plant => ({
    id, name: id, room: 'Salon', tags: [], createdAt: '', photos: [],
    tasks: [{ type: 'water', enabled: true, interval, baseInterval: base, nextDue: TODAY, snoozeCount: 0 }],
  });
  assert.deepEqual(learnedRhythms([p('a', 10, 10), p('b', 12, 10), p('c', 5, 9)]).map((r) => r.plant.id), ['c', 'b']);
  const j = journal([log('2026-11-01', 'water', 'done', 'b'), log(TODAY, 'mist', 'done', 'a'), log('2026-11-01', 'water', 'done', 'c')]);
  assert.deepEqual(j.map((l) => l.date + l.at), [TODAY + 'a', '2026-11-01c', '2026-11-01b']);
  assert.equal(journal(j, 'mist').length, 1);
});
