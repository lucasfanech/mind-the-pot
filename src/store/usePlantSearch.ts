import { useEffect, useState } from 'react';

import { normalize, type SpeciesPreset } from '@/lib/species';
import { MIN_QUERY, TrefleError, searchOnline, trefleConfig, type TrefleErrorKind } from '@/lib/trefle';

const DEBOUNCE_MS = 350;
/** Lu une fois : les variables EXPO_PUBLIC_ sont figées dans le bundle. */
export const ONLINE_SEARCH = trefleConfig() !== null;

export type PlantSearch =
  | { status: 'off' }
  | { status: 'loading'; hits: SpeciesPreset[] }
  | { status: 'done'; hits: SpeciesPreset[] }
  | { status: 'error'; kind: TrefleErrorKind; hits: SpeciesPreset[] };

type Result = { key: string; hits: SpeciesPreset[]; error?: TrefleErrorKind };

/**
 * Autocomplétion en ligne (Trefle) : attend une pause dans la frappe, annule la requête
 * précédente, et garde les derniers résultats affichés pendant le chargement suivant.
 */
export function usePlantSearch(query: string, { enabled = true, limit = 8 }: { enabled?: boolean; limit?: number } = {}): PlantSearch {
  const q = normalize(query);
  const active = ONLINE_SEARCH && enabled && q.length >= MIN_QUERY;
  const key = `${q}|${limit}`;
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!active) return;
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      searchOnline(q, { signal: ctrl.signal, limit }).then(
        (hits) => setResult({ key, hits }),
        (e: unknown) => {
          if (ctrl.signal.aborted) return;
          setResult((prev) => ({ key, hits: prev?.hits ?? [], error: e instanceof TrefleError ? e.kind : 'server' }));
        },
      );
    }, DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [active, q, key, limit]);

  if (!active) return { status: 'off' };
  const hits = result?.hits ?? [];
  if (result?.key !== key) return { status: 'loading', hits };
  if (result.error) return { status: 'error', kind: result.error, hits: [] };
  return { status: 'done', hits };
}
