import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  completeTask,
  defaultSnoozeDays,
  effectiveInterval,
  makeTask,
  recomputeFromLogs,
  resumeAfterPause,
  snoozeTask,
} from '@/lib/care';
import { addDays, diffDays, todayKey, type DayKey } from '@/lib/dates';
import { tr } from '@/i18n';
import { uid } from '@/lib/id';
import { buildSampleData } from '@/lib/sample';
import { registerSpecies, speciesById, type SpeciesPreset } from '@/lib/species';
import type { CareLog, CareType, Plant, Settings, SitterSession } from '@/lib/types';

export interface PlantInput {
  name: string;
  species?: string;
  room: string;
  location?: string;
  tags: string[];
  photoUri?: string;
  notes?: string;
  sitterNote?: string;
  tasks: { type: CareType; enabled: boolean; interval: number; months?: [number, number] }[];
  /** Ajout uniquement : dernier arrosage connu. */
  lastWatered?: DayKey | null;
}

interface UndoEntry {
  plant: Plant;
  logIds: string[];
}

export interface SnoozeResult {
  days: number;
  intervalBefore: number;
  intervalAfter: number;
}

interface State {
  plants: Plant[];
  logs: CareLog[];
  settings: Settings;
  customRooms: string[];
  customTags: string[];
  sitter: SitterSession | null;
  /** Guides pas à pas lus jusqu'au bout. */
  guidesDone: string[];
  /** Fiches Trefle des plantes enregistrées : gardées hors ligne, sans nouvelle requête. */
  remoteSpecies: SpeciesPreset[];
  /** Mind the Pot+ en vigueur (abonnement Google Play, ou simulation en dev) : aucune publicité. */
  plusActive: boolean;
  /** Dernier droit à Mind the Pot+ constaté auprès de Google Play (gardé pour démarrer hors ligne). */
  plusEntitled: boolean;
  /** Dev uniquement : Mind the Pot+ simulé depuis les réglages. Ignoré dans les builds de production. */
  plusSimulated: boolean;
  hydrated: boolean;
  lastUndo: UndoEntry | null;

  addPlant: (input: PlantInput) => string;
  updatePlant: (id: string, input: PlantInput) => void;
  deletePlant: (id: string) => void;
  complete: (plantId: string, type: CareType, opts?: { date?: DayKey; note?: string; backfilled?: boolean; time?: string }) => void;
  snooze: (plantId: string, type: CareType, days?: number) => SnoozeResult | null;
  deleteLog: (logId: string) => void;
  undo: () => void;
  addPhoto: (plantId: string, uri: string) => void;
  removePhoto: (plantId: string, photoId: string) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  addRoom: (name: string) => void;
  addTag: (name: string) => void;
  setSitter: (s: SitterSession | null) => void;
  markGuideDone: (id: string) => void;
  /** Droit constaté auprès de Google Play (démarrage, achat, retour dans l'app, restauration). */
  setPlusEntitlement: (entitled: boolean) => void;
  /** Dev : simule l'abonnement sans passer par Google Play. */
  setPlusSimulated: (on: boolean) => void;
  /** Recale les échéances tombées pendant une pause (hiver, hors saison). */
  catchUp: (today: DayKey) => void;
  loadSamples: () => void;
  resetAll: () => void;
}

export const DEFAULT_SETTINGS: Settings = {
  onboarded: false,
  notificationsEnabled: false,
  notifHour: 8,
  notifMinute: 30,
  seasonalAdjust: true,
  hemisphere: 'auto',
  themeMode: 'system',
  accent: 'sarcelle',
  eveningReminder: false,
  eveningHour: 19,
  ownerName: '',
  compactList: false,
  language: 'system',
};

function buildTasks(input: PlantInput, today: DayKey, previous?: Plant, seasonal = true) {
  return input.tasks.map((t) => {
    const old = previous?.tasks.find((x) => x.type === t.type);
    if (!old) {
      const lastDone = t.type === 'water' ? (input.lastWatered ?? undefined) : undefined;
      return makeTask(t.type, t.interval, today, lastDone, t.enabled, seasonal, t.months);
    }
    const next = { ...old, enabled: t.enabled };
    if (t.months) next.months = t.months;
    if (t.interval !== old.baseInterval) {
      // Nouveau rythme choisi à la main : il remplace le rythme appris.
      next.interval = t.interval;
      next.baseInterval = t.interval;
      next.nextDue = old.lastDone ? addDays(old.lastDone, effectiveInterval(next, old.lastDone, seasonal)) : old.nextDue;
    }
    // Un soin réactivé ne doit pas apparaître "en retard" depuis des semaines.
    if (t.enabled && !old.enabled && diffDays(today, next.nextDue) < 0) next.nextDue = today;
    return next;
  });
}

/** Mind the Pot+ en vigueur : abonnement constaté par Google Play, ou simulation dans une build de dev. */
function effectivePlus(entitled: boolean, simulated: boolean) {
  return entitled || (__DEV__ && simulated);
}

/** Ajoute la fiche Trefle choisie à l'ajout ou à la modification, si elle n'est pas déjà gardée. */
function keepRemoteSpecies(list: SpeciesPreset[], id: string | undefined): SpeciesPreset[] {
  if (!id?.startsWith('trefle:') || list.some((s) => s.id === id)) return list;
  const s = speciesById(id);
  return s ? [...list, s] : list;
}

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      plants: [],
      logs: [],
      settings: DEFAULT_SETTINGS,
      customRooms: [],
      customTags: [],
      sitter: null,
      guidesDone: [],
      remoteSpecies: [],
      plusActive: false,
      plusEntitled: false,
      plusSimulated: false,
      hydrated: false,
      lastUndo: null,

      addPlant: (input) => {
        const today = todayKey();
        const id = uid('p');
        const plant: Plant = {
          id,
          name: input.name.trim(),
          species: input.species,
          room: input.room,
          location: input.location?.trim() || undefined,
          tags: input.tags,
          photoUri: input.photoUri,
          notes: input.notes?.trim() || undefined,
          sitterNote: input.sitterNote?.trim() || undefined,
          createdAt: new Date().toISOString(),
          tasks: buildTasks(input, today, undefined, get().settings.seasonalAdjust),
          photos: input.photoUri ? [{ id: uid('ph'), uri: input.photoUri, date: today }] : [],
        };
        const logs = [...get().logs];
        if (input.lastWatered) {
          logs.push({
            id: uid('l'),
            plantId: id,
            type: 'water',
            kind: 'done',
            date: input.lastWatered,
            at: new Date().toISOString(),
            backfilled: true,
          });
        }
        set({ plants: [...get().plants, plant], logs, remoteSpecies: keepRemoteSpecies(get().remoteSpecies, input.species) });
        return id;
      },

      updatePlant: (id, input) => {
        const today = todayKey();
        set({
          plants: get().plants.map((p) => {
            if (p.id !== id) return p;
            const photos =
              input.photoUri && input.photoUri !== p.photoUri && !p.photos.some((x) => x.uri === input.photoUri)
                ? [...p.photos, { id: uid('ph'), uri: input.photoUri, date: today }]
                : p.photos;
            return {
              ...p,
              name: input.name.trim(),
              species: input.species,
              room: input.room,
              location: input.location?.trim() || undefined,
              tags: input.tags,
              photoUri: input.photoUri,
              notes: input.notes?.trim() || undefined,
              sitterNote: input.sitterNote?.trim() || undefined,
              tasks: buildTasks(input, today, p, get().settings.seasonalAdjust),
              photos,
            };
          }),
          remoteSpecies: keepRemoteSpecies(get().remoteSpecies, input.species),
        });
      },

      deletePlant: (id) =>
        set({
          plants: get().plants.filter((p) => p.id !== id),
          logs: get().logs.filter((l) => l.plantId !== id),
        }),

      complete: (plantId, type, opts) => {
        const today = todayKey();
        const date = opts?.date ?? today;
        const seasonal = get().settings.seasonalAdjust;
        const plant = get().plants.find((p) => p.id === plantId);
        const task = plant?.tasks.find((t) => t.type === type);
        if (!plant) return;
        const updated = task ? completeTask(task, date, seasonal) : undefined;
        const log: CareLog = {
          id: uid('l'),
          plantId,
          type,
          kind: 'done',
          date,
          at: new Date().toISOString(),
          note: opts?.note,
          backfilled: opts?.backfilled || date !== today || undefined,
          time: opts?.time,
          intervalAfter: updated?.interval,
        };
        set({
          plants: get().plants.map((p) =>
            p.id === plantId && updated ? { ...p, tasks: p.tasks.map((t) => (t.type === type ? updated : t)) } : p,
          ),
          logs: [...get().logs, log],
          lastUndo: { plant, logIds: [log.id] },
        });
      },

      snooze: (plantId, type, days) => {
        const today = todayKey();
        const seasonal = get().settings.seasonalAdjust;
        const plant = get().plants.find((p) => p.id === plantId);
        const task = plant?.tasks.find((t) => t.type === type);
        if (!plant || !task) return null;
        const updated = snoozeTask(task, today, days ?? defaultSnoozeDays(task, today, seasonal));
        // Délai réel jusqu'à la prochaine vérif (une échéance déjà plus lointaine est conservée).
        const d = Math.max(0, diffDays(today, updated.nextDue));
        const log: CareLog = {
          id: uid('l'),
          plantId,
          type,
          kind: 'snoozed',
          date: today,
          at: new Date().toISOString(),
          snoozeDays: d,
          note: type === 'water' ? tr().care.stillMoistNote : undefined,
          intervalAfter: updated.interval,
        };
        set({
          plants: get().plants.map((p) =>
            p.id === plantId ? { ...p, tasks: p.tasks.map((t) => (t.type === type ? updated : t)) } : p,
          ),
          logs: [...get().logs, log],
          lastUndo: { plant, logIds: [log.id] },
        });
        // Valeurs effectives (saison comprise), celles que l'utilisateur voit à l'écran.
        return {
          days: d,
          intervalBefore: effectiveInterval(task, today, seasonal),
          intervalAfter: effectiveInterval(updated, today, seasonal),
        };
      },

      deleteLog: (logId) => {
        const log = get().logs.find((l) => l.id === logId);
        if (!log) return;
        const logs = get().logs.filter((l) => l.id !== logId);
        const today = todayKey();
        const seasonal = get().settings.seasonalAdjust;
        set({
          logs,
          plants: get().plants.map((p) => {
            if (p.id !== log.plantId || log.kind !== 'done') return p;
            return {
              ...p,
              tasks: p.tasks.map((t) =>
                t.type === log.type && t.lastDone === log.date
                  ? recomputeFromLogs(t, logs.filter((l) => l.plantId === p.id), today, seasonal)
                  : t,
              ),
            };
          }),
        });
      },

      undo: () => {
        const u = get().lastUndo;
        if (!u) return;
        set({
          plants: get().plants.map((p) => (p.id === u.plant.id ? u.plant : p)),
          logs: get().logs.filter((l) => !u.logIds.includes(l.id)),
          lastUndo: null,
        });
      },

      addPhoto: (plantId, uri) => {
        const today = todayKey();
        set({
          plants: get().plants.map((p) =>
            p.id === plantId
              ? { ...p, photoUri: p.photoUri ?? uri, photos: [...p.photos, { id: uid('ph'), uri, date: today }] }
              : p,
          ),
        });
      },

      removePhoto: (plantId, photoId) =>
        set({
          plants: get().plants.map((p) => {
            if (p.id !== plantId) return p;
            const removed = p.photos.find((x) => x.id === photoId);
            const photos = p.photos.filter((x) => x.id !== photoId);
            const photoUri = removed && removed.uri === p.photoUri ? photos[photos.length - 1]?.uri : p.photoUri;
            return { ...p, photos, photoUri };
          }),
        }),

      updateSettings: (patch) => set({ settings: { ...get().settings, ...patch } }),

      addRoom: (name) => {
        const n = name.trim();
        if (n && !get().customRooms.includes(n)) set({ customRooms: [...get().customRooms, n] });
      },

      addTag: (name) => {
        const n = name.trim();
        if (n && !get().customTags.includes(n)) set({ customTags: [...get().customTags, n] });
      },

      setSitter: (s) => set({ sitter: s }),

      markGuideDone: (id) => {
        if (!get().guidesDone.includes(id)) set({ guidesDone: [...get().guidesDone, id] });
      },
      setPlusEntitlement: (entitled) => set({ plusEntitled: entitled, plusActive: effectivePlus(entitled, get().plusSimulated) }),
      setPlusSimulated: (on) => {
        const simulated = __DEV__ && on;
        set({ plusSimulated: simulated, plusActive: effectivePlus(get().plusEntitled, simulated) });
      },

      catchUp: (today) => {
        const seasonal = get().settings.seasonalAdjust;
        let changed = false;
        const plants = get().plants.map((p) => {
          const tasks = p.tasks.map((t) => resumeAfterPause(t, today, seasonal));
          if (tasks.every((t, i) => t === p.tasks[i])) return p;
          changed = true;
          return { ...p, tasks };
        });
        if (changed) set({ plants });
      },

      loadSamples: () => {
        const { plants, logs } = buildSampleData(todayKey());
        set({ plants: [...get().plants, ...plants], logs: [...get().logs, ...logs] });
      },

      resetAll: () =>
        set({
          plants: [],
          logs: [],
          customRooms: [],
          customTags: [],
          sitter: null,
          lastUndo: null,
          settings: {
            ...DEFAULT_SETTINGS,
            onboarded: true,
            themeMode: get().settings.themeMode,
            accent: get().settings.accent,
            language: get().settings.language,
            hemisphere: get().settings.hemisphere,
          },
        }),
    }),
    {
      name: 'mind-the-pot',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        plants: s.plants,
        logs: s.logs,
        settings: s.settings,
        customRooms: s.customRooms,
        customTags: s.customTags,
        sitter: s.sitter,
        guidesDone: s.guidesDone,
        remoteSpecies: s.remoteSpecies,
        plusEntitled: s.plusEntitled,
        plusSimulated: s.plusSimulated,
      }),
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<State>;
        registerSpecies(p.remoteSpecies ?? []);
        // Avant l'abonnement Google Play, `plusActive` ne pouvait venir que de la simulation de dev.
        const plusEntitled = p.plusEntitled ?? false;
        const plusSimulated = __DEV__ && (p.plusSimulated ?? p.plusActive ?? false);
        return {
          ...current,
          ...p,
          plusEntitled,
          plusSimulated,
          plusActive: effectivePlus(plusEntitled, plusSimulated),
          settings: { ...DEFAULT_SETTINGS, ...(p.settings ?? {}) },
        };
      },
      onRehydrateStorage: () => () => {
        useStore.setState({ hydrated: true });
      },
    },
  ),
);

export function usePlant(id: string | undefined): Plant | undefined {
  return useStore((s) => s.plants.find((p) => p.id === id));
}
