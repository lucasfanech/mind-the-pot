// Source unique de vérité du montage : tout est exprimé en temps du morceau (124 BPM).
// Le morceau commence au temps 23 de bgm-tech-house.mp3 pour que le drop (temps 31) tombe sur le temps 8 de la vidéo.

export const BPM = 124;
export const BEAT = (60 / BPM) * 30; // 14.516 frames
export const beatF = (n: number) => Math.round(n * BEAT);

/**
 * Décalage dans le fichier BGM (secondes) : 23 temps après la phase du kick.
 * Phase = attaque du kick (passe-bas 120 Hz, 50 % du pic), médiane sur 48 temps après le drop : 0,519 s.
 * (Le suivi de tempo donnait 0,459 s, soit ~2 images trop tôt : le kick tombait après les coupes.)
 */
export const BEAT_PHASE_S = 0.519;
export const BGM_OFFSET_S = BEAT_PHASE_S + 23 * (60 / BPM);

const shot = (a: number, b: number) => ({ from: beatF(a), dur: beatF(b) - beatF(a), beatA: a, beatB: b });

// Montage « rétention » : 84 temps (40,6 s). Accroche lisible dès l'image 0, marque en 4 temps,
// un nouveau texte toutes les ~2 s, aucun plan au-delà de 6,3 s.
export const SHOTS = {
  opening: shot(0, 12), // accroche (0–8) + marque (8–12)
  today: shot(12, 20),
  verify: shot(20, 29),
  names: shot(29, 36), // pilules qui accélèrent
  field: shot(36, 44),
  list: shot(44, 49),
  journal: shot(49, 62),
  picker: shot(62, 74), // 6 fonctionnalités, 1,75 temps chacune
  outro: shot(74, 84),
} as const;

export type ShotName = keyof typeof SHOTS;

/**
 * Plans accélérés : animés sur leur durée de conception (images), joués plus vite pour tenir dans leur place
 * (voir lib/time.tsx). Les autres plans sont joués à vitesse 1.
 */
const DESIGN_DUR: Partial<Record<ShotName, number>> = { today: 174, verify: 146, list: 87, journal: 232 };
export const designDur = (n: ShotName) => DESIGN_DUR[n] ?? SHOTS[n].dur;
export const speedOf = (n: ShotName) => designDur(n) / SHOTS[n].dur;
/** Image absolue de la vidéo pour une image de conception d'un plan. */
export const at = (n: ShotName, designF: number) => SHOTS[n].from + designF / speedOf(n);

export const TOTAL = SHOTS.outro.from + SHOTS.outro.dur;
/** Le drop / l'arrivée de la goutte, relatif au début de l'ouverture. */
export const DROP_F = beatF(8);
