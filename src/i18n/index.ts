// Langues de l'interface. Module pur (sans React) : la logique (dates, soins, catalogue, notifications)
// le lit aussi. Les tests Node tournent en français, la langue par défaut et celle des données de base.
//
// Usage dans un composant : `const t = tr();` puis `t.today.title`, `t.dates.inDays(3)`.
// La racine (`src/app/_layout.tsx`) appelle `setLang` pendant son rendu et remonte l'arbre à chaque
// changement de langue : aucun écran ne garde un texte de l'ancienne langue.
import { de } from './de/index.ts';
import { en } from './en/index.ts';
import { es } from './es/index.ts';
import { fr, type Dict } from './fr/index.ts';
import { it } from './it/index.ts';
import { pt } from './pt/index.ts';

export type { Dict };
export type { GuideText, SpeciesText } from './types.ts';

export const LANGS = ['fr', 'en', 'es', 'it', 'de', 'pt'] as const;
export type Lang = (typeof LANGS)[number];
/** Choix des réglages : la langue du téléphone, ou une langue imposée. */
export type LangPref = 'system' | Lang;

/** Nom de chaque langue dans cette langue (sélecteur des réglages). */
export const LANG_NAMES: Record<Lang, string> = {
  fr: 'Français',
  en: 'English',
  es: 'Español',
  it: 'Italiano',
  de: 'Deutsch',
  pt: 'Português',
};

const DICTS: Record<Lang, Dict> = { fr, en, es, it, de, pt };

let current: Lang = 'fr';

export function isLang(x: unknown): x is Lang {
  return typeof x === 'string' && (LANGS as readonly string[]).includes(x);
}

export function setLang(lang: Lang) {
  current = lang;
}

export function getLang(): Lang {
  return current;
}

/** Dictionnaire de la langue courante. */
export function tr(): Dict {
  return DICTS[current];
}

export function dictFor(lang: Lang): Dict {
  return DICTS[lang];
}

/**
 * Langue de l'interface : celle choisie dans les réglages, sinon la première langue du téléphone
 * que l'app parle (« pt-BR » → pt), sinon l'anglais.
 */
export function resolveLang(pref: LangPref | undefined, deviceLanguages: readonly (string | null | undefined)[]): Lang {
  if (pref && pref !== 'system' && isLang(pref)) return pref;
  for (const code of deviceLanguages) {
    const base = code?.toLowerCase().split(/[-_]/)[0];
    if (isLang(base)) return base;
  }
  return 'en';
}

/**
 * Objet dont chaque valeur est relue dans la langue courante à chaque accès :
 * `LIGHT_LABEL.soleil` reste un simple accès de propriété pour les écrans.
 */
export function liveRecord<K extends string | number>(keys: readonly K[], pick: (dict: Dict) => Record<K, string>): Record<K, string> {
  const out = {} as Record<K, string>;
  for (const k of keys) Object.defineProperty(out, k, { get: () => pick(tr())[k], enumerable: true });
  return out;
}
