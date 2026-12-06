// Mode plant-sitter : un lien autonome (checklist encodée) protégé par un code PIN.
// Aucun compte ni serveur : le gardien ouvre le lien dans Mind the Pot.
import * as Crypto from 'expo-crypto';
import * as Linking from 'expo-linking';

import { tr } from '../i18n';
import { CARE_META, effectiveInterval, isActive } from './care';
import { addDays, diffDays, type DayKey } from './dates';
import type { CareType, Plant, SitterSession } from './types';

export interface SitterPlant {
  /** nom */
  n: string;
  /** pièce */
  r: string;
  /** consigne */
  i: string;
  /** jours (décalage depuis le début) → soins */
  d: Record<number, CareType[]>;
  /** graine de l'illustration (id de la plante), pour la même image que chez le propriétaire */
  a?: string;
}

export interface SitterPayload {
  v: 1;
  /** prénom du propriétaire */
  o: string;
  s: DayKey;
  e: DayKey;
  salt: string;
  h: string;
  p: SitterPlant[];
}

export function randomPin(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
}

async function pinHash(pin: string, salt: string): Promise<string> {
  const hex = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `${salt}:${pin}`);
  return hex.slice(0, 16);
}

export async function verifyPin(payload: SitterPayload, pin: string): Promise<boolean> {
  return (await pinHash(pin.trim(), payload.salt)) === payload.h;
}

function defaultInstruction(types: CareType[]): string {
  if (types.includes('water')) return tr().sitter.checkSoilInstruction;
  return types.map((t) => CARE_META[t].label).join(' · ');
}

/** Soins à faire pendant la garde, jour par jour (on suppose que le gardien fait chaque soin le jour prévu). */
export function sitterPlan(plants: Plant[], start: DayKey, end: DayKey, seasonal: boolean): SitterPlant[] {
  const out: SitterPlant[] = [];
  for (const plant of plants) {
    const days: Record<number, CareType[]> = {};
    for (const task of plant.tasks) {
      if (task.type === 'repot' || task.type === 'prune') continue;
      let day = diffDays(task.nextDue, start) > 0 ? start : task.nextDue;
      for (let i = 0; i < 60 && diffDays(day, end) >= 0; i++) {
        if (isActive(task, day, seasonal)) {
          const off = diffDays(start, day);
          days[off] = [...(days[off] ?? []), task.type];
        }
        day = addDays(day, effectiveInterval(task, day, seasonal));
      }
    }
    if (Object.keys(days).length === 0) continue;
    const types = [...new Set(Object.values(days).flat())];
    out.push({ n: plant.name, r: plant.room, i: plant.sitterNote ?? defaultInstruction(types), d: days, a: plant.id });
  }
  return out;
}

export async function buildPayload(session: SitterSession, plants: Plant[], seasonal: boolean): Promise<SitterPayload> {
  const salt = Math.random().toString(36).slice(2, 10);
  return {
    v: 1,
    o: session.ownerName,
    s: session.start,
    e: session.end,
    salt,
    h: await pinHash(session.pin, salt),
    p: sitterPlan(plants, session.start, session.end, seasonal),
  };
}

export function buildLink(payload: SitterPayload): string {
  const d = JSON.stringify(payload);
  const base = process.env.EXPO_PUBLIC_SITTER_URL;
  if (base) return `${base}?d=${encodeURIComponent(d)}`;
  return Linking.createURL('/gardien', { queryParams: { d } });
}

export function parsePayload(raw: string | string[] | undefined): SitterPayload | null {
  if (!raw) return null;
  const value = Array.isArray(raw) ? raw[0] : raw;
  for (const candidate of [value, safeDecode(value)]) {
    try {
      const p = JSON.parse(candidate) as SitterPayload;
      if (p && p.v === 1 && typeof p.h === 'string' && Array.isArray(p.p)) return p;
    } catch {
      // essai suivant
    }
  }
  return null;
}

function safeDecode(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}
