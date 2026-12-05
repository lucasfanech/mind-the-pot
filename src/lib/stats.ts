// Statistiques de suivi (écran Suivi). Module pur, testé avec `npm test`.
import { CARE_TYPES } from './care.ts';
import { addDays, diffDays, startOfWeek, type DayKey } from './dates.ts';
import type { CareLog, CareType, Plant } from './types.ts';

const inWindow = (day: DayKey, from: DayKey, to: DayKey) => diffDays(from, day) >= 0 && diffDays(day, to) >= 0;

export interface Overview {
  /** Soins faits sur la période. */
  done: number;
  /** Même durée juste avant, pour comparer. */
  donePrev: number;
  water: number;
  /** "Encore humide" : autant d'arrosages évités. */
  saved: number;
  byType: { type: CareType; count: number }[];
}

/** Bilan des `days` derniers jours (aujourd'hui compris). */
export function overview(logs: CareLog[], today: DayKey, days = 30): Overview {
  const from = addDays(today, -(days - 1));
  const prevFrom = addDays(from, -days);
  const prevTo = addDays(from, -1);
  const counts = new Map<CareType, number>();
  let done = 0;
  let donePrev = 0;
  let saved = 0;
  for (const l of logs) {
    if (inWindow(l.date, from, today)) {
      if (l.kind === 'done') {
        done++;
        counts.set(l.type, (counts.get(l.type) ?? 0) + 1);
      } else if (l.type === 'water') saved++;
    } else if (l.kind === 'done' && inWindow(l.date, prevFrom, prevTo)) donePrev++;
  }
  const byType = CARE_TYPES.map((type) => ({ type, count: counts.get(type) ?? 0 }))
    .filter((x) => x.count > 0)
    .sort((a, b) => b.count - a.count);
  return { done, donePrev, water: counts.get('water') ?? 0, saved, byType };
}

/** Soins faits par semaine (lundi → dimanche), des `weeks` dernières semaines, la plus ancienne d'abord. */
export function weeklyCounts(logs: CareLog[], today: DayKey, weeks = 12): { start: DayKey; count: number }[] {
  const current = startOfWeek(today);
  const out = Array.from({ length: weeks }, (_, i) => ({ start: addDays(current, -7 * (weeks - 1 - i)), count: 0 }));
  const first = out[0].start;
  for (const l of logs) {
    if (l.kind !== 'done' || diffDays(first, l.date) < 0 || diffDays(l.date, today) < 0) continue;
    const idx = Math.floor(diffDays(first, l.date) / 7);
    if (idx >= 0 && idx < weeks) out[idx].count++;
  }
  return out;
}

/**
 * Semaines d'affilée avec au moins un soin. La semaine en cours ne casse pas la série
 * tant qu'elle n'est pas finie : on compte alors à partir de la semaine précédente.
 */
export function weekStreak(logs: CareLog[], today: DayKey): number {
  const weeks = new Set<DayKey>();
  for (const l of logs) if (l.kind === 'done' && diffDays(l.date, today) >= 0) weeks.add(startOfWeek(l.date));
  let week = startOfWeek(today);
  if (!weeks.has(week)) week = addDays(week, -7);
  let n = 0;
  while (weeks.has(week) && n < 520) {
    n++;
    week = addDays(week, -7);
  }
  return n;
}

export interface LearnedRhythm {
  plant: Plant;
  base: number;
  current: number;
}

/** Plantes dont le rythme d'arrosage a été ajusté par l'app (le plus grand écart d'abord). */
export function learnedRhythms(plants: Plant[]): LearnedRhythm[] {
  const out: LearnedRhythm[] = [];
  for (const plant of plants) {
    const t = plant.tasks.find((x) => x.type === 'water' && x.enabled);
    if (t && t.interval !== t.baseInterval) out.push({ plant, base: t.baseInterval, current: t.interval });
  }
  return out.sort((a, b) => Math.abs(b.current - b.base) - Math.abs(a.current - a.base));
}

/** Journal de tous les soins, du plus récent au plus ancien. */
export function journal(logs: CareLog[], type?: CareType): CareLog[] {
  return logs
    .filter((l) => !type || l.type === type)
    .sort((a, b) => (a.date === b.date ? (a.at < b.at ? 1 : -1) : a.date < b.date ? 1 : -1));
}
