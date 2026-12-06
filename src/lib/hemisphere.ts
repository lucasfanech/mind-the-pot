// Hémisphère de l'utilisateur. Les saisons (rythme d'arrosage, pause de l'engrais) et les mois du
// catalogue (semis, récolte, y compris ceux suggérés par Trefle) sont décrits sur le calendrier de
// l'hémisphère nord : au sud, ils sont décalés de 6 mois au calcul et à l'affichage. Les mois gardés
// dans les tâches (`CareTask.months`) restent sur ce calendrier de référence : changer d'hémisphère
// dans les réglages ne demande aucune migration.
//
// Module pur (sans React), comme la langue : la racine (`src/app/_layout.tsx`) appelle
// `setHemisphere` pendant son rendu, à côté de `setLang`, et remonte l'arbre quand il change.

export type Hemisphere = 'north' | 'south';
/** Choix des réglages : déduit de la région du téléphone ('auto'), ou imposé. */
export type HemispherePref = 'auto' | Hemisphere;

/**
 * Pays et territoires (ISO 3166-1 alpha-2) situés en majorité au sud de l'équateur.
 * Les pays à cheval sur l'équateur (Équateur, Kenya, Indonésie…) restent au nord par défaut :
 * leurs saisons ne suivent ni l'un ni l'autre modèle, l'utilisateur peut choisir dans les réglages.
 */
const SOUTH_REGIONS = new Set([
  // Amérique du Sud
  'AR', 'BO', 'BR', 'CL', 'FK', 'GS', 'PE', 'PY', 'UY',
  // Afrique et océan Indien
  'AO', 'BI', 'BW', 'IO', 'KM', 'LS', 'MG', 'MU', 'MW', 'MZ', 'NA', 'RE', 'RW', 'SC', 'SH', 'SZ', 'TZ', 'YT', 'ZA', 'ZM', 'ZW',
  // Océanie et Asie
  'AS', 'AU', 'CC', 'CK', 'CX', 'FJ', 'NC', 'NF', 'NR', 'NU', 'NZ', 'PF', 'PG', 'PN', 'SB', 'TK', 'TL', 'TO', 'TV', 'VU', 'WF', 'WS',
  // Antarctique et terres australes
  'AQ', 'BV', 'HM', 'TF',
]);

let current: Hemisphere = 'north';

export function setHemisphere(h: Hemisphere) {
  current = h;
}

export function getHemisphere(): Hemisphere {
  return current;
}

/** Hémisphère imposé dans les réglages, sinon celui de la région du téléphone (nord si elle est inconnue). */
export function resolveHemisphere(pref: HemispherePref | undefined, regionCodes: readonly (string | null | undefined)[]): Hemisphere {
  if (pref === 'north' || pref === 'south') return pref;
  const region = regionCodes.find((r) => !!r);
  return region && SOUTH_REGIONS.has(region.toUpperCase()) ? 'south' : 'north';
}

/**
 * Passe un mois 1–12 du calendrier de référence (nord) à celui de l'hémisphère `h`, ou l'inverse :
 * au sud, juillet tient le rôle de janvier, et le décalage de 6 mois est son propre inverse.
 */
export function shiftMonth(month: number, h: Hemisphere = current): number {
  return h === 'south' ? ((month + 5) % 12) + 1 : month;
}
