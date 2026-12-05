import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';

// Contrat avec l'app : l'URL que l'app construit doit passer telle quelle.
import { searchUrl } from '../../src/lib/trefle.ts';
import worker, { upstreamUrl } from './index.js';

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

const ctx = { waitUntil() {} };
const env = (extra = {}) => ({ TREFLE_TOKEN: 'secret-test', ...extra });

/** Remplace fetch (l'appel à Trefle) et note ce qui part. */
function mockTrefle(response = () => new Response('{"data":[]}', { status: 200, headers: { 'Content-Type': 'application/json' } })) {
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), headers: init?.headers ?? {} });
    return typeof response === 'function' ? response() : response;
  };
  return calls;
}

test("l'URL construite par l'app est relayée à Trefle avec le jeton, et rien d'autre de l'appareil", async () => {
  const calls = mockTrefle();
  const request = new Request(searchUrl('https://proxy.example', 'monstera', 8), {
    headers: { 'CF-Connecting-IP': '203.0.113.7', 'User-Agent': 'okhttp', Cookie: 'x=1' },
  });
  const res = await worker.fetch(request, env(), ctx);

  assert.equal(res.status, 200);
  assert.equal(res.headers.get('Cache-Control'), 'public, max-age=86400');
  assert.equal(calls.length, 1);
  const sent = new URL(calls[0].url);
  assert.equal(sent.origin + sent.pathname, 'https://trefle.io/api/v1/plants/search');
  assert.equal(sent.searchParams.get('q'), 'monstera');
  assert.equal(sent.searchParams.get('lang'), 'fr');
  assert.equal(sent.searchParams.get('per_page'), '8');
  assert.ok(sent.searchParams.get('fields').includes('scientific_name'));
  assert.deepEqual(Object.keys(calls[0].headers).sort(), ['Accept', 'Authorization']);
  assert.equal(calls[0].headers.Authorization, 'Bearer secret-test');
});

test('URL canonique : paramètres vérifiés, champs triés et dédoublonnés, per_page plafonné', () => {
  const { url } = upstreamUrl('https://p.example/plants/search/?fields=genus,family,genus&per_page=50&q=%20rose%20&lang=FR&token=vol', 'https://trefle.io/api/v1/');
  assert.equal(url, 'https://trefle.io/api/v1/plants/search?q=rose&lang=fr&per_page=20&fields=family%2Cgenus');
});

test('requêtes refusées sans appeler Trefle : autre chemin, q trop court, champ lourd, langue invalide, POST', async () => {
  const calls = mockTrefle();
  const status = async (url, init) => (await worker.fetch(new Request(url, init), env(), ctx)).status;
  assert.equal(await status('https://p.example/species/rosa-canina'), 404);
  assert.equal(await status('https://p.example/me'), 404);
  assert.equal(await status('https://p.example/plants/search?q=r'), 400);
  assert.equal(await status('https://p.example/plants/search?q=rose&fields=images'), 400);
  assert.equal(await status('https://p.example/plants/search?q=rose&lang=fra'), 400);
  assert.equal(await status('https://p.example/plants/search?q=rose&per_page=abc'), 400);
  assert.equal(await status('https://p.example/plants/search?q=rose', { method: 'POST', body: '{}' }), 405);
  assert.equal(calls.length, 0);
});

test("limite par appareil : 429 avec Retry-After, clé = l'IP du client", async () => {
  const calls = mockTrefle();
  const keys = [];
  const limiter = { limit: async ({ key }) => (keys.push(key), { success: false }) };
  const res = await worker.fetch(new Request('https://p.example/plants/search?q=rose', { headers: { 'CF-Connecting-IP': '198.51.100.2' } }), env({ SEARCH_LIMITER: limiter }), ctx);
  assert.equal(res.status, 429);
  assert.equal(res.headers.get('Retry-After'), '60');
  assert.deepEqual(keys, ['198.51.100.2']);
  assert.equal(calls.length, 0);
});

test('erreurs de Trefle : quota relayé, jeton refusé relayé, panne en 502, réseau en 502, secret manquant en 500', async () => {
  const run = async (response, e = env()) => {
    mockTrefle(response);
    return worker.fetch(new Request('https://p.example/plants/search?q=rose'), e, ctx);
  };
  const quota = await run(() => new Response('{}', { status: 429, headers: { 'Retry-After': '17' } }));
  assert.equal(quota.status, 429);
  assert.equal(quota.headers.get('Retry-After'), '17');
  assert.equal((await run(() => new Response('{}', { status: 401 }))).status, 401);
  assert.equal((await run(() => new Response('{}', { status: 503 }))).status, 502);
  assert.equal(
    (await run(() => {
      throw new TypeError('fetch failed');
    })).status,
    502,
  );
  const missing = await run(undefined, {});
  assert.equal(missing.status, 500);
  assert.equal((await missing.json()).code, 'missing_token');
});

test('cache : une recherche déjà faite est servie sans rappeler Trefle (clé sans jeton)', async () => {
  const store = new Map();
  globalThis.caches = {
    default: {
      match: async (req) => store.get(req.url)?.clone(),
      put: async (req, res) => void store.set(req.url, res),
    },
  };
  try {
    const calls = mockTrefle(() => new Response('{"data":[{"slug":"rosa-canina"}]}', { status: 200 }));
    const pending = [];
    const c = { waitUntil: (p) => pending.push(p) };
    const url = 'https://p.example/plants/search?q=rose&lang=fr';
    const first = await worker.fetch(new Request(url), env(), c);
    await Promise.all(pending);
    const second = await worker.fetch(new Request(url), env(), c);
    assert.equal(calls.length, 1);
    assert.deepEqual(await second.json(), await first.json());
    assert.ok([...store.keys()].every((k) => !k.includes('secret-test')));
  } finally {
    delete globalThis.caches;
  }
});
