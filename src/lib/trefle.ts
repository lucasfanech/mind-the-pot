// Recherche en ligne dans Trefle (https://trefle.io), base botanique ouverte (données CC BY 4.0).
// Chaque espèce trouvée devient une fiche de soin : celle du catalogue quand on l'a, sinon une fiche
// estimée à partir du genre, de la famille et des traits botaniques. Module pur, testé avec `npm test`.
//
// Configuration (.env.local, jamais commité) :
//   EXPO_PUBLIC_PLANTS_API_URL : un petit proxy qui ajoute le jeton côté serveur (à utiliser en production) ;
//   EXPO_PUBLIC_TREFLE_TOKEN   : appel direct à Trefle, pour le développement seulement. Ce jeton finit en clair
//                                dans l'APK : Trefle demande de ne jamais le livrer dans une app mobile.
import { getLang, tr, type Lang } from '../i18n/index.ts';
import { SPECIES, normalize, registerSpecies, type Humidity, type Light, type MonthRange, type SpeciesCategory, type SpeciesPreset } from './species.ts';
import type { CareType } from './types.ts';

export interface TrefleConfig {
  baseUrl: string;
  token?: string;
}

type Month = 'jan' | 'feb' | 'mar' | 'apr' | 'may' | 'jun' | 'jul' | 'aug' | 'sep' | 'oct' | 'nov' | 'dec';

/** Une ligne de `/plants/search` avec les champs demandés dans `FIELDS`. */
export interface TrefleSpecies {
  id: number;
  slug: string;
  scientific_name: string;
  common_name?: string | null;
  common_name_lang?: string | null;
  /** Tous les noms, par code de langue (parfois `fr` et `fra` pour le français). */
  common_names?: Record<string, string[] | null> | null;
  family?: string | null;
  genus?: string | null;
  image_url?: string | null;
  edible?: boolean | null;
  vegetable?: boolean | null;
  growth?: {
    light?: number | null;
    atmospheric_humidity?: number | null;
    fruit_months?: (Month | null)[] | null;
  } | null;
  specifications?: { toxicity?: 'none' | 'low' | 'medium' | 'high' | null } | null;
}

export type TrefleErrorKind = 'offline' | 'quota' | 'auth' | 'server';

export class TrefleError extends Error {
  kind: TrefleErrorKind;
  constructor(kind: TrefleErrorKind, message?: string) {
    super(message ?? kind);
    this.kind = kind;
  }
}

const TREFLE_API = 'https://trefle.io/api/v1';
const FIELDS = 'scientific_name,common_name,common_name_lang,common_names,family,genus,image_url,edible,vegetable,growth,specifications';
/** Pas de requête en dessous : Trefle limite à 60 requêtes par minute. */
export const MIN_QUERY = 3;

export function trefleConfig(): TrefleConfig | null {
  // Accès en notation pointée obligatoire : Expo remplace ces expressions à la compilation.
  const proxy = process.env.EXPO_PUBLIC_PLANTS_API_URL;
  if (proxy) return { baseUrl: proxy.replace(/\/+$/, '') };
  const token = process.env.EXPO_PUBLIC_TREFLE_TOKEN;
  if (token) return { baseUrl: TREFLE_API, token };
  return null;
}

export function searchUrl(baseUrl: string, query: string, limit: number): string {
  const params = [`q=${encodeURIComponent(query.trim())}`, `lang=${getLang()}`, `per_page=${limit}`, `fields=${FIELDS}`];
  return `${baseUrl}/plants/search?${params.join('&')}`;
}

// ---------------------------------------------------------------------------
// Espèce Trefle → fiche de soin

const MONTHS: Month[] = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** Plus petite période (mois 1–12, à cheval sur l'année possible) qui couvre tous les mois donnés. */
export function monthRangeOf(months: (string | null)[] | null | undefined): MonthRange | undefined {
  const set = new Set<number>();
  for (const m of months ?? []) {
    const i = MONTHS.indexOf(m as Month);
    if (i >= 0) set.add(i + 1);
  }
  if (set.size === 0) return undefined;
  if (set.size === 12) return [1, 12];
  // On coupe l'année au plus long trou de mois absents.
  let bestStart = 0;
  let bestLen = 0;
  for (let start = 1; start <= 12; start++) {
    const prev = start === 1 ? 12 : start - 1;
    if (set.has(start) || !set.has(prev)) continue;
    let len = 0;
    while (len < 12 && !set.has(((start - 1 + len) % 12) + 1)) len++;
    if (len > bestLen) {
      bestLen = len;
      bestStart = start;
    }
  }
  const first = ((bestStart - 1 + bestLen) % 12) + 1;
  const last = bestStart === 1 ? 12 : bestStart - 1;
  return [first, last];
}

/** Indicateur d'Ellenberg L (1 ombre profonde → 9 plein soleil). */
function lightOf(l: number | null | undefined): Light | undefined {
  if (l == null) return undefined;
  if (l >= 8) return 'soleil';
  if (l >= 6) return 'vive';
  return 'mi-ombre';
}

/** Humidité de l'air de Julve (1 très sec → 9 saturé). */
function humidityOf(h: number | null | undefined): Humidity | undefined {
  if (h == null) return undefined;
  if (h <= 3) return 'faible';
  if (h >= 7) return 'elevee';
  return 'moyenne';
}

const SUCCULENT_FAMILIES = new Set(['cactaceae', 'crassulaceae', 'aizoaceae']);
const SUCCULENT_GENERA = new Set(['aloe', 'haworthia', 'haworthiopsis', 'gasteria', 'agave', 'curio', 'kalanchoe']);
const AROMATIC_GENERA = new Set(['ocimum', 'mentha', 'thymus', 'petroselinum', 'coriandrum', 'anethum', 'origanum', 'melissa', 'levisticum', 'satureja', 'cymbopogon', 'aloysia', 'laurus']);
const BALCONY_FRUIT_GENERA = new Set(['fragaria', 'rubus', 'vaccinium', 'ribes']);

// Conseils d'arrosage par catégorie : `tr().labels.trefle.water`.
const DEFAULTS: Record<SpeciesCategory, Pick<SpeciesPreset, 'intervals' | 'light' | 'humidity'>> = {
  interieur: { intervals: { water: 9, fertilize: 30, rotate: 14 }, light: 'indirecte', humidity: 'moyenne' },
  succulente: { intervals: { water: 18 }, light: 'soleil', humidity: 'faible' },
  balcon: { intervals: { water: 5, fertilize: 21 }, light: 'soleil', humidity: 'moyenne' },
  aromatique: { intervals: { water: 3, harvest: 7 }, light: 'vive', humidity: 'moyenne' },
  potager: { intervals: { water: 2, fertilize: 14, harvest: 4 }, light: 'soleil', humidity: 'moyenne' },
};

const genusOf = (latin: string | undefined) => (latin ? normalize(latin.split(/\s+/)[0]) : '');

function guessCategory(row: TrefleSpecies, genus: string): SpeciesCategory {
  const family = normalize(row.family ?? '');
  if (SUCCULENT_FAMILIES.has(family) || SUCCULENT_GENERA.has(genus)) return 'succulente';
  if (AROMATIC_GENERA.has(genus)) return 'aromatique';
  if (row.vegetable || (row.edible && BALCONY_FRUIT_GENERA.has(genus))) return 'potager';
  // Les indicateurs d'Ellenberg n'existent que pour la flore européenne, qui pousse dehors.
  if (row.growth?.light != null) return 'balcon';
  return 'interieur';
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Codes de langue sous lesquels Trefle range les noms communs (ISO 639-1 et 639-2). */
const NAME_CODES: Record<Lang, string[]> = {
  fr: ['fr', 'fra'],
  en: ['en', 'eng'],
  es: ['es', 'spa'],
  it: ['it', 'ita'],
  de: ['de', 'deu', 'ger'],
  pt: ['pt', 'por'],
};

/**
 * Nom courant à afficher dans la langue `lang`. Le `common_name` de Trefle est le nom le plus cité par
 * ses sources, parfois régional (« béringène ») : on préfère le nom qui correspond à la saisie.
 */
export function localName(row: TrefleSpecies, query: string | undefined, lang: Lang): string | undefined {
  const codes = NAME_CODES[lang];
  const names = codes
    .flatMap((c) => row.common_names?.[c] ?? [])
    .map((n) => n.trim())
    .filter(Boolean);
  const q = query ? normalize(query) : '';
  if (q) {
    const match = names.find((n) => normalize(n).startsWith(q)) ?? names.find((n) => normalize(n).includes(q));
    if (match) return capitalize(match);
  }
  if (row.common_name && row.common_name_lang && codes.includes(row.common_name_lang)) return capitalize(row.common_name.trim());
  return names[0] ? capitalize(names[0]) : undefined;
}

/** Nom français (langue de base). */
export function frenchName(row: TrefleSpecies, query?: string): string | undefined {
  return localName(row, query, 'fr');
}

/**
 * Fiche de soin d'une espèce Trefle. Même espèce que le catalogue : la fiche du catalogue.
 * Même genre : ses rythmes. Sinon : les rythmes types de la catégorie devinée.
 */
export function toPreset(row: TrefleSpecies, query?: string): SpeciesPreset {
  const latin = row.scientific_name;
  const exact = SPECIES.find((s) => s.latin && normalize(s.latin) === normalize(latin));
  if (exact) return exact;

  const genus = normalize(row.genus ?? '') || genusOf(latin);
  const sibling = genus ? SPECIES.find((s) => genusOf(s.latin) === genus) : undefined;
  const category = sibling?.category ?? guessCategory(row, genus);
  const base = sibling ?? DEFAULTS[category];
  const intervals: Partial<Record<CareType, number>> = { ...base.intervals };
  // Mois de fructification de Trefle, sur le calendrier nord comme le catalogue :
  // c'est l'affichage et le calcul des pauses qui les décalent de 6 mois dans l'hémisphère sud.
  const fruit = category === 'potager' ? monthRangeOf(row.growth?.fruit_months) : undefined;
  if (category === 'potager' && !intervals.harvest) intervals.harvest = DEFAULTS.potager.intervals.harvest;

  const local = localName(row, query, getLang());
  const toxicity = row.specifications?.toxicity;

  return {
    id: `trefle:${row.slug}`,
    name: local ?? latin,
    latin,
    category,
    intervals,
    light: lightOf(row.growth?.light) ?? base.light,
    humidity: humidityOf(row.growth?.atmospheric_humidity) ?? base.humidity,
    petSafe: toxicity === 'medium' || toxicity === 'high' ? false : undefined,
    level: sibling?.level ?? 2,
    water: sibling?.water ?? tr().labels.trefle.water[category],
    tip: sibling ? tr().labels.trefle.tipSibling(sibling.name) : tr().labels.trefle.tipDefault,
    basedOn: sibling?.id ?? '',
    harvest: fruit ?? sibling?.harvest,
    sow: sibling?.sow,
    source: 'trefle',
    family: row.family ?? undefined,
    imageUrl: row.image_url ?? undefined,
  };
}

// ---------------------------------------------------------------------------
// Requête

const CACHE = new Map<string, SpeciesPreset[]>();
const CACHE_MAX = 60;

function errorFor(status: number): TrefleError {
  if (status === 401 || status === 403) return new TrefleError('auth', `HTTP ${status}`);
  if (status === 429) return new TrefleError('quota', `HTTP ${status}`);
  return new TrefleError('server', `HTTP ${status}`);
}

/**
 * Espèces correspondant à la saisie, sans doublon. Les résultats sont gardés en mémoire :
 * retaper la même recherche ne coûte pas de requête.
 */
export async function searchOnline(
  query: string,
  opts: { signal?: AbortSignal; limit?: number; config?: TrefleConfig | null; fetchImpl?: typeof fetch } = {},
): Promise<SpeciesPreset[]> {
  const config = opts.config === undefined ? trefleConfig() : opts.config;
  if (!config) throw new TrefleError('auth', 'Recherche en ligne non configurée');
  const limit = opts.limit ?? 8;
  const key = `${getLang()}|${normalize(query)}|${limit}`;
  const cached = CACHE.get(key);
  if (cached) return cached;

  let res: Response;
  try {
    res = await (opts.fetchImpl ?? fetch)(searchUrl(config.baseUrl, query, limit), {
      signal: opts.signal,
      headers: { Accept: 'application/json', ...(config.token ? { Authorization: `Bearer ${config.token}` } : {}) },
    });
  } catch (e) {
    if (opts.signal?.aborted) throw e;
    throw new TrefleError('offline', e instanceof Error ? e.message : String(e));
  }
  if (!res.ok) throw errorFor(res.status);
  const json = (await res.json()) as { data?: TrefleSpecies[] };

  const seen = new Set<string>();
  const out: SpeciesPreset[] = [];
  for (const row of json.data ?? []) {
    if (!row?.slug || !row.scientific_name) continue;
    const preset = toPreset(row, query);
    if (seen.has(preset.id)) continue;
    seen.add(preset.id);
    out.push(preset);
  }
  // Les fiches doivent être retrouvables par leur id (écran de la fiche, formulaire d'ajout).
  registerSpecies(out);
  if (CACHE.size >= CACHE_MAX) CACHE.delete(CACHE.keys().next().value!);
  CACHE.set(key, out);
  return out;
}
