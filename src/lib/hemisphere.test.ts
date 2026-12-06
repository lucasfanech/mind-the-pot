import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';

import { getHemisphere, resolveHemisphere, setHemisphere, shiftMonth } from './hemisphere.ts';
import { monthName, monthsLabel, speciesById } from './species.ts';
import { toPreset } from './trefle.ts';

afterEach(() => setHemisphere('north'));

test('hémisphère : choix des réglages, sinon la région du téléphone, sinon nord', () => {
  assert.equal(resolveHemisphere('auto', ['BR']), 'south');
  assert.equal(resolveHemisphere('auto', ['AU', 'FR']), 'south');
  assert.equal(resolveHemisphere('auto', ['za']), 'south');
  assert.equal(resolveHemisphere('auto', ['FR']), 'north');
  assert.equal(resolveHemisphere('auto', ['PT']), 'north');
  // Première région connue ; région inconnue ou absente : nord.
  assert.equal(resolveHemisphere('auto', [null, 'NZ']), 'south');
  assert.equal(resolveHemisphere('auto', [null]), 'north');
  assert.equal(resolveHemisphere(undefined, []), 'north');
  // Un choix imposé l'emporte sur la région.
  assert.equal(resolveHemisphere('south', ['FR']), 'south');
  assert.equal(resolveHemisphere('north', ['AR']), 'north');
});

test('décalage des mois : 6 mois au sud, rien au nord, son propre inverse', () => {
  assert.equal(shiftMonth(1, 'south'), 7);
  assert.equal(shiftMonth(7, 'south'), 1);
  assert.equal(shiftMonth(6, 'south'), 12);
  assert.equal(shiftMonth(12, 'south'), 6);
  for (let m = 1; m <= 12; m++) {
    assert.equal(shiftMonth(m, 'north'), m);
    assert.equal(shiftMonth(shiftMonth(m, 'south'), 'south'), m);
  }
  // Par défaut : l'hémisphère courant.
  assert.equal(getHemisphere(), 'north');
  assert.equal(shiftMonth(3), 3);
  setHemisphere('south');
  assert.equal(shiftMonth(3), 9);
});

test('catalogue au sud : semis et récolte décalés de 6 mois, « toute l’année » inchangé', () => {
  const tomato = speciesById('tomate');
  assert.ok(tomato?.sow && tomato.harvest);
  assert.equal(monthsLabel(tomato.harvest), 'juillet → octobre');
  setHemisphere('south');
  assert.equal(monthsLabel(tomato.sow), 'septembre → octobre');
  assert.equal(monthsLabel(tomato.harvest), 'janvier → avril');
  assert.equal(monthName(7), 'janvier');
  assert.equal(monthsLabel([1, 12]), "toute l'année");
  assert.equal(monthsLabel([6, 6]), 'décembre');
});

test('saison de récolte suggérée par Trefle : calendrier nord gardé, affichée décalée au sud', () => {
  const p = toPreset({
    id: 1,
    slug: 'solanum-melongena',
    scientific_name: 'Solanum melongena',
    genus: 'Solanum',
    vegetable: true,
    growth: { light: 8, fruit_months: ['jul', 'aug', 'sep'] },
  });
  setHemisphere('south');
  assert.deepEqual(p.harvest, [7, 9]);
  assert.equal(monthsLabel(p.harvest!), 'janvier → mars');
});
