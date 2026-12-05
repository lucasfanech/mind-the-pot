// Proxy de recherche Trefle pour Mind the Pot (Cloudflare Worker).
//
// L'app appelle GET <url du Worker>/plants/search?q=…&lang=fr&per_page=…&fields=…
// Le Worker vérifie la requête, ajoute le jeton Trefle (secret TREFLE_TOKEN, jamais dans l'APK)
// et la relaie à https://trefle.io/api/v1. Aucun autre chemin n'est relayé, et rien de l'appareil
// (IP, en-têtes) n'est transmis à Trefle.

const DEFAULT_UPSTREAM = 'https://trefle.io/api/v1';
const SEARCH_PATH = '/plants/search';
const MAX_PER_PAGE = 20;
const MAX_QUERY = 80;
/** Les fiches botaniques changent rarement : un jour de cache (actif sur un domaine personnalisé). */
const CACHE_SECONDS = 86400;

/** Champs de liste acceptés par Trefle, sans les collections lourdes (images, sources, répartitions…). */
const ALLOWED_FIELDS = new Set([
  'author',
  'bibliography',
  'common_name',
  'common_name_lang',
  'common_names',
  'complete_data',
  'duration',
  'edible',
  'edible_part',
  'family',
  'family_common_name',
  'flower',
  'foliage',
  'fruit_or_seed',
  'genus',
  'genus_id',
  'growth',
  'id',
  'image_url',
  'links',
  'main_image',
  'rank',
  'scientific_name',
  'slug',
  'specifications',
  'status',
  'synonyms_count',
  'vegetable',
  'year',
]);

function json(status, body, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers },
  });
}

function fail(status, code, message, headers) {
  return json(status, { error: true, code, message }, headers);
}

/**
 * URL Trefle équivalente à la requête de l'app, paramètres vérifiés et remis dans un ordre fixe
 * (elle sert aussi de clé de cache). Renvoie `{ error }` si la requête n'est pas une recherche valide.
 */
export function upstreamUrl(requestUrl, upstream = DEFAULT_UPSTREAM) {
  const url = new URL(requestUrl);
  const path = url.pathname.replace(/\/+$/, '');
  if (path !== SEARCH_PATH) return { error: fail(404, 'not_found', 'Seule la recherche de plantes est disponible.') };

  const p = url.searchParams;
  const q = (p.get('q') ?? '').trim();
  if (q.length < 2 || q.length > MAX_QUERY) return { error: fail(400, 'invalid_query', `q : entre 2 et ${MAX_QUERY} caractères.`) };

  const params = new URLSearchParams({ q });

  const lang = p.get('lang');
  if (lang) {
    if (!/^[a-z]{2}$/i.test(lang)) return { error: fail(400, 'invalid_lang', 'lang : un code ISO 639-1, comme fr.') };
    params.set('lang', lang.toLowerCase());
  }

  const perPage = p.get('per_page');
  if (perPage) {
    const n = Number(perPage);
    if (!Number.isInteger(n) || n < 1) return { error: fail(400, 'invalid_per_page', 'per_page : un entier positif.') };
    params.set('per_page', String(Math.min(n, MAX_PER_PAGE)));
  }

  const fields = p.get('fields');
  if (fields) {
    const list = [...new Set(fields.split(',').map((f) => f.trim()).filter(Boolean))].sort();
    const unknown = list.filter((f) => !ALLOWED_FIELDS.has(f));
    if (unknown.length) return { error: fail(400, 'invalid_fields', `Champs refusés : ${unknown.join(', ')}.`) };
    if (list.length) params.set('fields', list.join(','));
  }

  return { url: `${upstream.replace(/\/+$/, '')}${SEARCH_PATH}?${params}` };
}

export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'GET') return fail(405, 'method_not_allowed', 'GET uniquement.', { Allow: 'GET' });
    if (!env.TREFLE_TOKEN) return fail(500, 'missing_token', 'Secret TREFLE_TOKEN absent : lancer `npx wrangler secret put TREFLE_TOKEN`.');

    const target = upstreamUrl(request.url, env.TREFLE_API || DEFAULT_UPSTREAM);
    if (target.error) return target.error;

    // Limite par appareil : protège le quota Trefle (60 requêtes par minute) si l'URL du Worker circule.
    if (env.SEARCH_LIMITER) {
      const ip = request.headers.get('CF-Connecting-IP') ?? 'inconnue';
      const { success } = await env.SEARCH_LIMITER.limit({ key: ip });
      if (!success) return fail(429, 'rate_limited', 'Trop de recherches, réessaie dans une minute.', { 'Retry-After': '60' });
    }

    const cache = typeof caches !== 'undefined' ? caches.default : null;
    const cacheKey = new Request(target.url);
    const hit = cache ? await cache.match(cacheKey) : undefined;
    if (hit) return hit;

    let upstream;
    try {
      upstream = await fetch(target.url, {
        headers: { Accept: 'application/json', Authorization: `Bearer ${env.TREFLE_TOKEN}` },
      });
    } catch {
      return fail(502, 'upstream_unreachable', 'Trefle est injoignable.');
    }

    if (!upstream.ok) {
      console.error('Trefle a répondu', upstream.status);
      const retry = upstream.headers.get('Retry-After');
      // 401 : le jeton du Worker est refusé ; l'app affiche « recherche mal configurée ».
      const status = upstream.status >= 500 ? 502 : upstream.status;
      return fail(status, 'upstream_error', `Trefle a répondu ${upstream.status}.`, retry ? { 'Retry-After': retry } : {});
    }

    const response = new Response(upstream.body, {
      status: 200,
      headers: {
        'Content-Type': upstream.headers.get('Content-Type') ?? 'application/json; charset=utf-8',
        'Cache-Control': `public, max-age=${CACHE_SECONDS}`,
      },
    });
    if (cache) ctx.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  },
};
