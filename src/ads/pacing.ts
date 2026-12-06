// Rythme des publicités plein écran : module pur (sans SDK), testé par `npm test`.
//
// Un interstitiel n'apparaît qu'à une « pause naturelle » : un guide terminé, une fiche du
// catalogue refermée. Jamais au lancement, jamais pendant un soin, un formulaire ou l'accueil.

export const PACING = {
  /** Au plus une pub toutes les 3 pauses naturelles. */
  everyPauses: 3,
  /** Au moins 5 minutes entre deux pubs plein écran. */
  minGapMs: 5 * 60_000,
  /** Rien pendant la première minute d'utilisation. */
  sessionGraceMs: 60_000,
  /** 3 pubs plein écran par jour au maximum. */
  maxPerDay: 3,
  /** Aucune pub plein écran pendant les 3 premiers jours après l'installation. */
  installGraceDays: 3,
} as const;

export interface PacingState {
  /** Pauses naturelles depuis la dernière pub. */
  pauses: number;
  /** Heure (ms) de la dernière pub plein écran, 0 si aucune. */
  lastShownAt: number;
  /** Jour (AAAA-MM-JJ) auquel se rapporte `shownToday`. */
  day: string;
  shownToday: number;
  /** Premier jour d'utilisation (AAAA-MM-JJ). */
  firstSeen: string;
}

export function dayKeyOf(ms: number): string {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Nombre de jours entre deux dates AAAA-MM-JJ (b − a). */
export function daysBetween(a: string, b: string): number {
  const utc = (k: string) => {
    const [y, m, d] = k.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((utc(b) - utc(a)) / 86_400_000);
}

export function initialPacing(now: number): PacingState {
  const day = dayKeyOf(now);
  return { pauses: 0, lastShownAt: 0, day, shownToday: 0, firstSeen: day };
}

/** Compte une pause naturelle (et remet le compteur du jour à zéro si la date a changé). */
export function countPause(s: PacingState, now: number): PacingState {
  const day = dayKeyOf(now);
  return { ...s, pauses: s.pauses + 1, ...(day !== s.day ? { day, shownToday: 0 } : {}) };
}

/** La pub peut-elle passer maintenant ? `s` est l'état après `countPause`. */
export function interstitialAllowed(s: PacingState, now: number, sessionStart: number): boolean {
  const day = dayKeyOf(now);
  const shownToday = day === s.day ? s.shownToday : 0;
  return (
    daysBetween(s.firstSeen, day) >= PACING.installGraceDays &&
    now - sessionStart >= PACING.sessionGraceMs &&
    s.pauses >= PACING.everyPauses &&
    now - s.lastShownAt >= PACING.minGapMs &&
    shownToday < PACING.maxPerDay
  );
}

/** État après l'affichage d'une pub plein écran. */
export function markShown(s: PacingState, now: number): PacingState {
  const day = dayKeyOf(now);
  return { ...s, pauses: 0, lastShownAt: now, day, shownToday: (day === s.day ? s.shownToday : 0) + 1 };
}
