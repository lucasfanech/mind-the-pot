import type { LangPref } from '../i18n/index.ts';
import type { AccentName } from '../theme/colors.ts';
import type { DayKey } from './dates.ts';
import type { HemispherePref } from './hemisphere.ts';

export type CareType = 'water' | 'fertilize' | 'mist' | 'prune' | 'rotate' | 'repot' | 'harvest';

export interface CareTask {
  type: CareType;
  enabled: boolean;
  /** Rythme courant en jours (appris pour l'arrosage, hors saison). */
  interval: number;
  /** Rythme de départ choisi par l'utilisateur. */
  baseInterval: number;
  lastDone?: DayKey;
  nextDue: DayKey;
  /** Reports consécutifs depuis le dernier soin. */
  snoozeCount: number;
  /**
   * Mois actifs [début, fin] (1–12), ex. récolte des tomates de juillet à octobre ; hors de ces mois, le soin est en pause.
   * Calendrier de l'hémisphère nord, comme le catalogue : décalé de 6 mois au sud (voir lib/hemisphere).
   */
  months?: [number, number];
}

export type CareLogKind = 'done' | 'snoozed';

export interface CareLog {
  id: string;
  plantId: string;
  type: CareType;
  kind: CareLogKind;
  date: DayKey;
  /** Horodatage ISO de l'enregistrement. */
  at: string;
  snoozeDays?: number;
  /** Rythme après l'action (pour l'historique "rythme ajusté à 12 j"). */
  intervalAfter?: number;
  note?: string;
  /** Enregistré après coup ("soin oublié"). */
  backfilled?: boolean;
  /** Heure du soin "HH:MM" si elle diffère de l'enregistrement (soin saisi après coup). */
  time?: string;
}

export interface PhotoEntry {
  id: string;
  uri: string;
  date: DayKey;
}

export interface Plant {
  id: string;
  name: string;
  /** Identifiant de la fiche du catalogue (src/lib/species.ts), si la plante en vient. */
  species?: string;
  room: string;
  location?: string;
  tags: string[];
  photoUri?: string;
  notes?: string;
  /** Consigne affichée au gardien ("1 verre d'eau si terre sèche"). */
  sitterNote?: string;
  createdAt: string;
  tasks: CareTask[];
  photos: PhotoEntry[];
}

export type ThemeMode = 'system' | 'light' | 'dark';

export interface Settings {
  onboarded: boolean;
  notificationsEnabled: boolean;
  notifHour: number;
  notifMinute: number;
  seasonalAdjust: boolean;
  /** Saisons et calendrier du potager : hémisphère de la région du téléphone ('auto'), ou imposé. */
  hemisphere: HemispherePref;
  themeMode: ThemeMode;
  accent: AccentName;
  /** Second rappel le soir, seulement si un soin du jour reste à faire. */
  eveningReminder: boolean;
  eveningHour: number;
  ownerName: string;
  compactList: boolean;
  /** Langue de l'interface : celle du téléphone ('system') ou une langue choisie dans les réglages. */
  language: LangPref;
}

export interface SitterSession {
  pin: string;
  start: DayKey;
  end: DayKey;
  ownerName: string;
  createdAt: string;
}
