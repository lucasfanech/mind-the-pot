// Source unique de vérité du montage : tout est exprimé en temps du morceau (124 BPM).
// Le morceau commence au temps 23 de bgm-tech-house.mp3 pour que le drop (temps 31) tombe sur le temps 8 de la vidéo.

export const BPM = 124;
export const BEAT = (60 / BPM) * 30; // 14.516 frames
export const beatF = (n: number) => Math.round(n * BEAT);

/** Décalage dans le fichier BGM (secondes) : phase mesurée 0.459 s + 23 temps. */
export const BGM_OFFSET_S = 0.459 + 23 * (60 / BPM);

const shot = (a: number, b: number) => ({ from: beatF(a), dur: beatF(b) - beatF(a), beatA: a, beatB: b });

export const SHOTS = {
  opening: shot(0, 16), // accroche (0–8) + marque (8–16)
  today: shot(16, 28),
  verify: shot(28, 38),
  names: shot(38, 52),
  field: shot(52, 60),
  list: shot(60, 66),
  journal: shot(66, 82),
  picker: shot(82, 94),
  outro: shot(94, 106),
} as const;

export type ShotName = keyof typeof SHOTS;

export const TOTAL = SHOTS.outro.from + SHOTS.outro.dur;
/** Le drop / l'arrivée de la goutte, relatif au début de l'ouverture. */
export const DROP_F = beatF(8);
