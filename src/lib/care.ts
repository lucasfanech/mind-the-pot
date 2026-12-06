// Logique de soins : rythme adaptatif, saisons, échéances, projection calendrier.
// Module pur (aucune dépendance React) pour pouvoir le tester avec `npm test`.
import { tr } from '../i18n/index.ts';
import { addDays, diffDays, monthOf, timeOfIso, toKey, type DayKey } from './dates.ts';
import { getHemisphere, shiftMonth, type Hemisphere } from './hemisphere.ts';
import type { CareLog, CareTask, CareType, Plant } from './types.ts';

export const CARE_TYPES: CareType[] = ['water', 'fertilize', 'mist', 'rotate', 'prune', 'repot', 'harvest'];

export interface CareMeta {
  label: string;
  /** Nom d'icône (voir components/Icon). */
  icon: string;
  /** Libellé d'historique. */
  doneLabel: string;
  defaultInterval: number;
  /** Rythme modulé par la saison (été/hiver). */
  seasonal: boolean;
  /** Mis en pause l'hiver. */
  winterPause: boolean;
}

/** Libellés relus dans la langue courante à chaque accès. */
function meta(type: CareType, m: Omit<CareMeta, 'label' | 'doneLabel'>): CareMeta {
  return {
    ...m,
    get label() {
      return tr().care.labels[type];
    },
    get doneLabel() {
      return tr().care.done[type];
    },
  };
}

export const CARE_META: Record<CareType, CareMeta> = {
  water: meta('water', { icon: 'water_drop', defaultInterval: 10, seasonal: true, winterPause: false }),
  fertilize: meta('fertilize', { icon: 'eco', defaultInterval: 30, seasonal: false, winterPause: true }),
  mist: meta('mist', { icon: 'humidity_low', defaultInterval: 3, seasonal: true, winterPause: false }),
  rotate: meta('rotate', { icon: 'autorenew', defaultInterval: 14, seasonal: false, winterPause: false }),
  prune: meta('prune', { icon: 'content_cut', defaultInterval: 90, seasonal: false, winterPause: false }),
  repot: meta('repot', { icon: 'potted_plant', defaultInterval: 365, seasonal: false, winterPause: false }),
  // La saison de récolte vient de la fiche (mois actifs de la tâche), pas de l'hiver.
  harvest: meta('harvest', { icon: 'harvest', defaultInterval: 4, seasonal: false, winterPause: false }),
};

/** Mois 1–12 dans la plage [début, fin], qui peut chevaucher la fin d'année. */
export function inMonthRange(month: number, range: [number, number]): boolean {
  const [a, b] = range;
  return a <= b ? month >= a && month <= b : month >= a || month <= b;
}

// ---------- Saisons ----------

/**
 * Mois 1–12 du calendrier de référence (hémisphère nord, celui du catalogue et de `CareTask.months`)
 * qui correspond au jour `day` chez l'utilisateur : au sud, un jour de juillet compte comme janvier.
 */
export function referenceMonthOf(day: DayKey, h: Hemisphere = getHemisphere()): number {
  return shiftMonth(monthOf(day) + 1, h);
}

export type Season = 'winter' | 'summer' | 'mid';

/** Hiver de décembre à février, été de juin à août (l'inverse dans l'hémisphère sud). */
export function seasonOf(day: DayKey, h: Hemisphere = getHemisphere()): Season {
  const m = referenceMonthOf(day, h);
  if (m === 12 || m <= 2) return 'winter';
  if (m >= 6 && m <= 8) return 'summer';
  return 'mid';
}

const SEASON_FACTOR: Record<Season, number> = { winter: 1.3, summer: 0.85, mid: 1 };

export function seasonFactor(day: DayKey, seasonalAdjust: boolean): number {
  return seasonalAdjust ? SEASON_FACTOR[seasonOf(day)] : 1;
}

/** "Hiver (-30 %)" : moins d'eau en hiver, un peu plus en été. */
export function seasonLabel(day: DayKey, seasonalAdjust: boolean): string | null {
  if (!seasonalAdjust) return null;
  const s = seasonOf(day);
  if (s === 'winter') return tr().care.seasonWinter;
  if (s === 'summer') return tr().care.seasonSummer;
  return null;
}

export function effectiveInterval(task: CareTask, day: DayKey, seasonalAdjust: boolean): number {
  if (!CARE_META[task.type].seasonal) return task.interval;
  return Math.max(1, Math.round(task.interval * seasonFactor(day, seasonalAdjust)));
}

/** Hors de ses mois actifs (récolte…) ou en pause hivernale (engrais, si l'ajustement saisonnier est actif). */
export function isPaused(task: CareTask, day: DayKey, seasonalAdjust: boolean): boolean {
  if (isOutOfSeason(task, day)) return true;
  return seasonalAdjust && CARE_META[task.type].winterPause && seasonOf(day) === 'winter';
}

/** Hors saison à cause des mois actifs de la tâche (et non de l'hiver). */
export function isOutOfSeason(task: CareTask, day: DayKey): boolean {
  return !!task.months && !inMonthRange(referenceMonthOf(day), task.months);
}

/**
 * Une échéance tombée pendant une pause (hiver, hors saison) reprend au premier jour actif
 * au lieu d'apparaître "en retard de 90 j" à la sortie de l'hiver.
 */
export function resumeAfterPause(task: CareTask, today: DayKey, seasonalAdjust: boolean): CareTask {
  if (diffDays(task.nextDue, today) <= 0 || isPaused(task, today, seasonalAdjust)) return task;
  let day = today;
  for (let i = 0; i < 400; i++) {
    const prev = addDays(day, -1);
    if (diffDays(task.nextDue, prev) < 0) break;
    if (isPaused(task, prev, seasonalAdjust)) return { ...task, nextDue: day, snoozeCount: 0 };
    day = prev;
  }
  return task;
}

export function isActive(task: CareTask, day: DayKey, seasonalAdjust: boolean): boolean {
  return task.enabled && !isPaused(task, day, seasonalAdjust);
}

// ---------- Création ----------

export function makeTask(
  type: CareType,
  interval: number,
  today: DayKey,
  lastDone?: DayKey,
  enabled = true,
  seasonalAdjust = true,
  months?: [number, number],
): CareTask {
  const task: CareTask = {
    type,
    enabled,
    interval,
    baseInterval: interval,
    lastDone,
    nextDue: today,
    snoozeCount: 0,
  };
  if (months) task.months = months;
  // Même calcul qu'après un soin : le rythme de la saison s'applique dès la première échéance.
  // Sans dernier soin connu, on propose une vérification dès aujourd'hui (arrosage) ou au prochain cycle.
  if (lastDone) task.nextDue = addDays(lastDone, effectiveInterval(task, lastDone, seasonalAdjust));
  else if (type !== 'water' && type !== 'mist') task.nextDue = addDays(today, effectiveInterval(task, today, seasonalAdjust));
  return task;
}

// ---------- Actions ----------

const MIN_LEARN = 0.5;
const MAX_LEARN = 3;
const LEARNING_RATE = 0.3;

/**
 * Marque un soin comme fait le jour `doneDay`.
 * Arrosage : le rythme apprend de l'intervalle réellement observé (moyenne glissante),
 * corrigé de la saison pour rester comparable d'une saison à l'autre.
 */
export function completeTask(task: CareTask, doneDay: DayKey, seasonalAdjust: boolean): CareTask {
  // Un soin saisi après coup, plus ancien que le dernier connu, ne change pas le rythme.
  if (task.lastDone && diffDays(task.lastDone, doneDay) <= 0) return task;

  let interval = task.interval;
  if (task.type === 'water' && task.lastDone) {
    const observed = diffDays(task.lastDone, doneDay) / seasonFactor(doneDay, seasonalAdjust);
    if (observed >= task.interval * MIN_LEARN && observed <= task.interval * MAX_LEARN) {
      interval = Math.max(1, Math.round((1 - LEARNING_RATE) * task.interval + LEARNING_RATE * observed));
    }
  }
  const next: CareTask = { ...task, interval, lastDone: doneDay, snoozeCount: 0 };
  next.nextDue = addDays(doneDay, effectiveInterval(next, doneDay, seasonalAdjust));
  return next;
}

/** Report par défaut : ~30 % du rythme, entre 1 et 7 jours (10 j → +3 j). */
export function defaultSnoozeDays(task: CareTask, day: DayKey, seasonalAdjust: boolean): number {
  const eff = effectiveInterval(task, day, seasonalAdjust);
  return Math.min(7, Math.max(1, Math.round(eff * 0.3)));
}

/** Le rythme d'arrosage qui serait appliqué après un report "terre encore humide". */
export function intervalAfterSnooze(task: CareTask, days: number): number {
  if (task.type !== 'water' && task.type !== 'mist') return task.interval;
  const grown = task.interval + Math.max(1, Math.round((days * 2) / 3));
  return Math.min(grown, task.baseInterval * MAX_LEARN);
}

/**
 * Reporte un soin. Pour l'arrosage, "Encore humide" est un signal : la terre sèche moins vite
 * que prévu, donc le rythme s'allonge (10 j + report de 3 j → 12 j).
 */
export function snoozeTask(task: CareTask, today: DayKey, days: number): CareTask {
  // Vérifiée en avance, une terre encore humide est normale : le rythme ne bouge pas
  // et l'échéance prévue n'est jamais avancée.
  const due = diffDays(today, task.nextDue) <= 0;
  const target = addDays(today, days);
  const moved = diffDays(task.nextDue, target) > 0;
  return {
    ...task,
    interval: due ? intervalAfterSnooze(task, days) : task.interval,
    nextDue: moved ? target : task.nextDue,
    snoozeCount: moved ? task.snoozeCount + 1 : task.snoozeCount,
  };
}

/**
 * Recalcule une tâche à partir de l'historique restant (après suppression d'une entrée par erreur).
 */
export function recomputeFromLogs(task: CareTask, logs: CareLog[], today: DayKey, seasonalAdjust: boolean): CareTask {
  const done = logs
    .filter((l) => l.type === task.type && l.kind === 'done')
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const last = done[0]?.date;
  const next: CareTask = { ...task, lastDone: last, snoozeCount: 0 };
  next.nextDue = last ? addDays(last, effectiveInterval(next, last, seasonalAdjust)) : today;
  return next;
}

// ---------- Lecture ----------

/**
 * Heure du soin : celle saisie pour un soin oublié, sinon l'heure d'enregistrement
 * (un soin noté sur le moment). `null` si l'heure n'est pas connue.
 */
export function logTime(log: CareLog): string | null {
  if (log.time) return log.time;
  if (log.backfilled || !log.at) return null;
  // L'horodatage ne vaut heure du soin que s'il tombe le jour même.
  return toKey(new Date(log.at)) === log.date ? timeOfIso(log.at) : null;
}

export type DueStatus = 'today' | 'overdue' | 'upcoming';

export interface DueItem {
  plant: Plant;
  task: CareTask;
  status: DueStatus;
  /** Jours avant l'échéance (négatif = en retard). */
  delta: number;
}

export function dueItems(plants: Plant[], today: DayKey, seasonalAdjust: boolean, horizonDays = 0): DueItem[] {
  const items: DueItem[] = [];
  for (const plant of plants) {
    for (const task of plant.tasks) {
      if (!isActive(task, today, seasonalAdjust)) continue;
      const delta = diffDays(today, task.nextDue);
      if (delta > horizonDays) continue;
      const status: DueStatus = delta < 0 ? 'overdue' : delta === 0 ? 'today' : 'upcoming';
      items.push({ plant, task, status, delta });
    }
  }
  return items.sort((a, b) => a.delta - b.delta || CARE_TYPES.indexOf(a.task.type) - CARE_TYPES.indexOf(b.task.type));
}

/** Prochaine échéance active de la plante (la plus proche). */
export function nextDueOf(plant: Plant, today: DayKey, seasonalAdjust: boolean): CareTask | undefined {
  return plant.tasks
    .filter((t) => isActive(t, today, seasonalAdjust))
    .sort((a, b) => (a.nextDue < b.nextDue ? -1 : a.nextDue > b.nextDue ? 1 : 0))[0];
}

export function waterTask(plant: Plant): CareTask | undefined {
  return plant.tasks.find((t) => t.type === 'water' && t.enabled);
}

// ---------- Calendrier ----------

export type CalendarStatus = 'todo' | 'overdue' | 'postponed' | 'done';

export interface CalendarEntry {
  plantId: string;
  plantName: string;
  type: CareType;
  status: CalendarStatus;
}

/**
 * Entrées par jour sur [from, to] : historique pour le passé, projection du rythme pour le futur.
 */
export function calendarEntries(
  plants: Plant[],
  logs: CareLog[],
  from: DayKey,
  to: DayKey,
  today: DayKey,
  seasonalAdjust: boolean,
): Map<DayKey, CalendarEntry[]> {
  const map = new Map<DayKey, CalendarEntry[]>();
  const push = (day: DayKey, e: CalendarEntry) => {
    if (diffDays(from, day) < 0 || diffDays(day, to) < 0) return;
    const list = map.get(day) ?? [];
    if (!list.some((x) => x.plantId === e.plantId && x.type === e.type && x.status === e.status)) list.push(e);
    map.set(day, list);
  };
  const byId = new Map(plants.map((p) => [p.id, p]));

  for (const log of logs) {
    const plant = byId.get(log.plantId);
    if (!plant || diffDays(log.date, today) < 0) continue;
    push(log.date, {
      plantId: plant.id,
      plantName: plant.name,
      type: log.type,
      status: log.kind === 'done' ? 'done' : 'postponed',
    });
  }

  for (const plant of plants) {
    for (const task of plant.tasks) {
      if (!task.enabled) continue;
      const base = { plantId: plant.id, plantName: plant.name, type: task.type };
      let day = task.nextDue;
      const late = diffDays(today, day) < 0;
      if (late) {
        if (!isPaused(task, today, seasonalAdjust)) push(day, { ...base, status: 'overdue' });
        day = today;
      }
      // Projection des occurrences futures (au plus 400 pour borner la boucle).
      for (let i = 0; i < 400 && diffDays(day, to) >= 0; i++) {
        if (!isPaused(task, day, seasonalAdjust) && !(late && i === 0)) {
          const status: CalendarStatus = i === 0 && task.snoozeCount > 0 ? 'postponed' : 'todo';
          push(day, { ...base, status });
        }
        day = addDays(day, effectiveInterval(task, day, seasonalAdjust));
      }
    }
  }
  return map;
}

const STATUS_ORDER: CalendarStatus[] = ['overdue', 'todo', 'postponed', 'done'];

export function sortCalendarEntries(entries: CalendarEntry[]): CalendarEntry[] {
  return [...entries].sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status));
}

// ---------- Notification groupée ----------

/** Plantes à regarder le jour `day` si rien n'est fait d'ici là. */
export function plantsDueOn(plants: Plant[], day: DayKey, seasonalAdjust: boolean): { plant: Plant; types: CareType[] }[] {
  const out: { plant: Plant; types: CareType[] }[] = [];
  for (const plant of plants) {
    const types = plant.tasks
      .filter((t) => isActive(t, day, seasonalAdjust) && diffDays(t.nextDue, day) >= 0)
      .map((t) => t.type);
    if (types.length) out.push({ plant, types });
  }
  return out;
}

export function groupedNotificationBody(due: { plant: Plant; types: CareType[] }[]): string | null {
  if (due.length === 0) return null;
  const t = tr().care.notif;
  const watering = due.filter((d) => d.types.includes('water'));
  const first = (watering[0] ?? due[0]).plant.name;
  if (due.length === 1) {
    const only = due[0];
    if (only.types.includes('water')) return t.checkOne(first);
    return t.careOne(first, CARE_META[only.types[0]].label);
  }
  if (watering.length > 0) return t.checkMany(first, due.length - 1);
  return t.careMany(due.length);
}

/** Rappel du soir : seulement si un soin du jour n'a pas encore été fait. Ton calme, report possible. */
export function eveningNotificationBody(due: { plant: Plant; types: CareType[] }[]): string | null {
  if (due.length === 0) return null;
  const t = tr().care.notif;
  if (due.length === 1) {
    const only = due[0];
    if (only.types.includes('water')) return t.eveningCheckOne(only.plant.name);
    return t.eveningCareOne(only.plant.name, CARE_META[only.types[0]].label);
  }
  return t.eveningMany(due.length);
}
