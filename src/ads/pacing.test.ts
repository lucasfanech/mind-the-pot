import assert from 'node:assert/strict';
import { test } from 'node:test';

import { PACING, countPause, daysBetween, initialPacing, interstitialAllowed, markShown, type PacingState } from './pacing.ts';

const MIN = 60_000;
const DAY = 24 * 60 * MIN;
// Lundi 7 décembre 2026, 10 h, heure locale.
const T0 = new Date(2026, 11, 7, 10, 0).getTime();

/** Utilisateur installé depuis assez longtemps, session ouverte depuis 10 minutes. */
function veteran(extra: Partial<PacingState> = {}): PacingState {
  return { ...initialPacing(T0 - 10 * DAY), day: initialPacing(T0).day, ...extra };
}

function pauses(s: PacingState, n: number, now: number) {
  let out = s;
  for (let i = 0; i < n; i++) out = countPause(out, now);
  return out;
}

test('jours entre deux dates, y compris un changement de mois et d’année', () => {
  assert.equal(daysBetween('2026-12-30', '2027-01-02'), 3);
  assert.equal(daysBetween('2026-03-28', '2026-03-30'), 2);
  assert.equal(daysBetween('2026-12-07', '2026-12-07'), 0);
});

test('une pub au plus toutes les 3 pauses naturelles', () => {
  const start = T0 - 10 * MIN;
  let s = veteran();
  s = pauses(s, PACING.everyPauses - 1, T0);
  assert.equal(interstitialAllowed(s, T0, start), false);
  s = countPause(s, T0);
  assert.equal(interstitialAllowed(s, T0, start), true);
  s = markShown(s, T0);
  assert.equal(s.pauses, 0);
  assert.equal(s.shownToday, 1);
});

test('5 minutes minimum entre deux pubs, même après 3 pauses', () => {
  const start = T0 - 30 * MIN;
  const s = pauses(markShown(veteran(), T0), 3, T0 + 4 * MIN);
  assert.equal(interstitialAllowed(s, T0 + 4 * MIN, start), false);
  assert.equal(interstitialAllowed(s, T0 + 5 * MIN, start), true);
});

test('rien pendant la première minute de la session', () => {
  const s = pauses(veteran(), 3, T0);
  assert.equal(interstitialAllowed(s, T0, T0 - 30_000), false);
  assert.equal(interstitialAllowed(s, T0, T0 - MIN), true);
});

test('rien pendant les 3 premiers jours après l’installation', () => {
  const start = T0 - 10 * MIN;
  const fresh = pauses(initialPacing(T0 - 2 * DAY), 5, T0);
  assert.equal(interstitialAllowed(fresh, T0, start), false);
  const third = pauses(initialPacing(T0 - 3 * DAY), 5, T0);
  assert.equal(interstitialAllowed(third, T0, start), true);
});

test('3 pubs par jour au maximum, compteur remis à zéro le lendemain', () => {
  const start = T0 - 10 * MIN;
  let s = veteran();
  let now = T0;
  for (let i = 0; i < PACING.maxPerDay; i++) {
    s = pauses(s, 3, now);
    assert.equal(interstitialAllowed(s, now, start), true, `pub ${i + 1}`);
    s = markShown(s, now);
    now += 10 * MIN;
  }
  s = pauses(s, 3, now);
  assert.equal(interstitialAllowed(s, now, start), false, '4e pub du jour refusée');

  const tomorrow = T0 + DAY;
  const next = countPause(s, tomorrow);
  assert.equal(next.shownToday, 0);
  assert.equal(interstitialAllowed(next, tomorrow, tomorrow - 10 * MIN), true);
});
