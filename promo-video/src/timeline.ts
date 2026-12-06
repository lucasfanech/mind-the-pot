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

export const SHOTS = {
  opening: shot(0, 16), // accroche (0–8) + marque (8–16)
  today: shot(16, 28),
  verify: shot(28, 38),
  names: shot(38, 50),
  field: shot(50, 58),
  list: shot(58, 64),
  journal: shot(64, 80),
  picker: shot(80, 95), // 7 fonctionnalités, 2 temps chacune
  outro: shot(95, 107),
} as const;

export type ShotName = keyof typeof SHOTS;

export const TOTAL = SHOTS.outro.from + SHOTS.outro.dur;
/** Le drop / l'arrivée de la goutte, relatif au début de l'ouverture. */
export const DROP_F = beatF(8);
