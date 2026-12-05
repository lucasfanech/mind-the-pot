import assert from 'node:assert/strict';
import { test } from 'node:test';

import { speciesById } from './species.ts';
import { TrefleError, frenchName, monthRangeOf, searchOnline, searchUrl, toPreset, type TrefleSpecies } from './trefle.ts';

const row = (r: Partial<TrefleSpecies> & { slug: string; scientific_name: string }): TrefleSpecies => ({ id: 1, ...r });

test('période de mois : contiguë, à cheval sur l’année, mois isolé, toute l’année', () => {
  assert.deepEqual(monthRangeOf(['jul', 'aug', 'sep', 'oct']), [7, 10]);
  assert.deepEqual(monthRangeOf(['nov', 'dec', 'jan', 'feb']), [11, 2]);
  assert.deepEqual(monthRangeOf(['jun']), [6, 6]);
  assert.deepEqual(monthRangeOf(['jan', 'feb', 'jul', 'aug']), [7, 2]);
  assert.equal(monthRangeOf([]), undefined);
  assert.equal(monthRangeOf(null), undefined);
  assert.deepEqual(monthRangeOf(['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']), [1, 12]);
});

test('même espèce que le catalogue : on garde la fiche du catalogue', () => {
  const p = toPreset(row({ slug: 'monstera-deliciosa', scientific_name: 'Monstera deliciosa', common_name: 'Swiss cheese plant', common_name_lang: 'en' }));
  assert.equal(p.id, 'monstera');
  assert.equal(p.source, undefined);
});

test('même genre : rythmes de la fiche sœur, nom français et toxicité de Trefle', () => {
  const p = toPreset(
    row({
      slug: 'monstera-adansonii',
      scientific_name: 'Monstera adansonii',
      genus: 'Monstera',
      family: 'Araceae',
      common_name: 'monstera d’Adanson',
      common_name_lang: 'fr',
      specifications: { toxicity: 'high' },
      image_url: 'https://example.org/m.jpg',
    }),
  );
  assert.equal(p.id, 'trefle:monstera-adansonii');
  assert.equal(p.name, 'Monstera d’Adanson');
  assert.equal(p.category, 'interieur');
  assert.equal(p.intervals.water, 10);
  assert.equal(p.petSafe, false);
  assert.equal(p.imageUrl, 'https://example.org/m.jpg');
  assert.equal(p.source, 'trefle');
});

test('légume inconnu du catalogue : potager, saison de récolte tirée des mois de fruits', () => {
  const p = toPreset(
    row({
      slug: 'solanum-melongena',
      scientific_name: 'Solanum melongena',
      genus: 'Solanum',
      vegetable: true,
      common_name: 'aubergine',
      common_name_lang: 'fr',
      growth: { light: 8, fruit_months: ['jul', 'aug', 'sep'] },
    }),
  );
  // Même genre que la tomate : on reprend ses rythmes, mais la saison vient de Trefle.
  assert.equal(p.category, 'potager');
  assert.equal(p.name, 'Aubergine');
  assert.deepEqual(p.harvest, [7, 9]);
  assert.ok(p.intervals.harvest);
  assert.equal(p.light, 'soleil');
});

test('sans parent connu : catégorie devinée (succulente, flore européenne), nom latin à défaut de nom français', () => {
  const cactus = toPreset(row({ slug: 'mammillaria-elongata', scientific_name: 'Mammillaria elongata', genus: 'Mammillaria', family: 'Cactaceae', common_name: 'ladyfinger cactus', common_name_lang: 'en' }));
  assert.equal(cactus.category, 'succulente');
  assert.equal(cactus.name, 'Mammillaria elongata');
  assert.equal(cactus.intervals.water, 18);
  assert.equal(cactus.petSafe, undefined);

  const wild = toPreset(row({ slug: 'digitalis-purpurea', scientific_name: 'Digitalis purpurea', genus: 'Digitalis', family: 'Plantaginaceae', growth: { light: 6, atmospheric_humidity: 3 } }));
  assert.equal(wild.category, 'balcon');
  assert.equal(wild.light, 'vive');
  assert.equal(wild.humidity, 'faible');
});

test('nom affiché : le nom français qui correspond à la saisie, sinon le plus cité, sinon le latin', () => {
  const melongena = row({
    slug: 'solanum-melongena',
    scientific_name: 'Solanum melongena',
    common_name: 'béringène',
    common_name_lang: 'fr',
    common_names: { fr: ['aubergine', 'béringène', 'melongène'], en: ['eggplant'] },
  });
  assert.equal(frenchName(melongena, 'auberg'), 'Aubergine');
  assert.equal(frenchName(melongena, 'melon'), 'Melongène');
  assert.equal(frenchName(melongena, 'Solanum'), 'Béringène');
  assert.equal(toPreset(melongena, 'aubergine').name, 'Aubergine');
  assert.equal(frenchName(row({ slug: 'x', scientific_name: 'X y', common_names: { fra: ['nom fra'] } })), 'Nom fra');
  assert.equal(frenchName(row({ slug: 'x', scientific_name: 'X y', common_name: 'eggplant', common_name_lang: 'en' })), undefined);
});

test('requête : URL, jeton en en-tête, doublons retirés, fiches retrouvables par id, cache', async () => {
  const calls: { url: string; auth?: string }[] = [];
  const fetchImpl = (async (url: string, init?: RequestInit) => {
    calls.push({ url, auth: (init?.headers as Record<string, string>)?.Authorization });
    return new Response(
      JSON.stringify({
        data: [
          { id: 1, slug: 'cocos-nucifera', scientific_name: 'Cocos nucifera', common_name: 'cocotier', common_name_lang: 'fr', family: 'Arecaceae', genus: 'Cocos' },
          { id: 1, slug: 'cocos-nucifera', scientific_name: 'Cocos nucifera' },
          { id: 2, slug: 'monstera-deliciosa', scientific_name: 'Monstera deliciosa' },
        ],
      }),
      { status: 200 },
    );
  }) as typeof fetch;
  const config = { baseUrl: 'https://trefle.io/api/v1', token: 'test-token' };

  const hits = await searchOnline('Coco', { config, fetchImpl, limit: 5 });
  assert.deepEqual(hits.map((h) => h.id), ['trefle:cocos-nucifera', 'monstera']);
  assert.equal(calls[0].url, searchUrl(config.baseUrl, 'Coco', 5));
  assert.match(calls[0].url, /lang=fr/);
  assert.equal(calls[0].auth, 'Bearer test-token');
  assert.equal(speciesById('trefle:cocos-nucifera')?.name, 'Cocotier');

  await searchOnline('coco ', { config, fetchImpl, limit: 5 });
  assert.equal(calls.length, 1, 'même recherche : servie par le cache');
});

test('erreurs : quota, jeton refusé, hors ligne, non configuré', async () => {
  const status = (s: number) => (async () => new Response('{}', { status: s })) as unknown as typeof fetch;
  const config = { baseUrl: 'https://proxy.example' };
  const kind = async (p: Promise<unknown>) => {
    try {
      await p;
      return 'ok';
    } catch (e) {
      return e instanceof TrefleError ? e.kind : 'autre';
    }
  };
  assert.equal(await kind(searchOnline('rose a', { config, fetchImpl: status(429) })), 'quota');
  assert.equal(await kind(searchOnline('rose b', { config, fetchImpl: status(401) })), 'auth');
  assert.equal(await kind(searchOnline('rose c', { config, fetchImpl: status(503) })), 'server');
  const offline = (async () => {
    throw new TypeError('Network request failed');
  }) as unknown as typeof fetch;
  assert.equal(await kind(searchOnline('rose d', { config, fetchImpl: offline })), 'offline');
  assert.equal(await kind(searchOnline('rose e', { config: null })), 'auth');
});
