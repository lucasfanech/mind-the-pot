// Table centrale des SFX (sound-design §4) : chaque son est épinglé sur la crête voulue, relative au plan.
// Sequence.from = crête visée − crête interne du fichier (mesurée dans audio-manifest.json) − décalage de sortie.
import manifest from '../public/audio/sfx/audio-manifest.json';
import { SHOTS, DROP_F, BEAT, at } from './timeline';
import { popFrameOf } from './scenes/Journal';
import { PICKER_S0, PICKER_STEP } from './scenes/Picker';
import { PILL_AT, NAMES_FIN } from './scenes/Names';
import { FIELD_LAND } from './scenes/Field';

export type Sfx = { from: number; src: string; volume: number; dur?: number; note: string };

/** Retard de la piste audio du MP4 (priming AAC, 2048 échantillons à 48 kHz). Mesuré le 2026-12-06 par corrélation
 * croisée de 7 sons dans le rendu (Remotion 4.0.484, h264 + AAC 48 kHz, MP4) : +1,27 à +1,29 f. */
export const OUTPUT_AUDIO_OFFSET_F = 1.28;

const PEAK_F: Record<string, number> = Object.fromEntries(
  (manifest.assets as { file: string; analysis: { energy_peak_seconds: number } }[]).map((a) => [a.file, a.analysis.energy_peak_seconds * 30]),
);

const F = {
  drop: 'fs-166325-gain20.mp3', // goutte d'eau, studio
  splash: 'fs-398039.mp3', // petite éclaboussure
  whoosh: 'fs-719637.mp3', // bambou, rapide
  swish: 'fs-389590-gain12.mp3', // swing court et doux (+12 dB)
  passBy: 'fs-877978.mp3', // souffle aérien gauche→droite
  shutter: 'fs-579883.mp3', // Pentax K1000
  switchClick: 'fs-278205.mp3', // interrupteur mécanique
  key: 'fs-380137.mp3', // touche de machine à écrire
  thump: 'fs-630030.mp3', // basse profonde avec écho
  kick: 'fs-339437.mp3', // coup sourd très grave
  riser: 'fs-859482.mp3', // montée cinéma discrète
  twinkle: 'fs-639429-gain10.mp3', // scintillement cristallin
  leaves: 'fs-106130.mp3', // feuilles froissées
} as const;

const pin = (peakF: number, src: string, volume: number, note: string, dur?: number): Sfx => ({
  from: Math.max(0, Math.round(peakF - (PEAK_F[src] ?? 0) - OUTPUT_AUDIO_OFFSET_F)),
  src,
  volume,
  dur,
  note,
});

const S = SHOTS;

export const SFX: Sfx[] = [
  // 1. Ouverture : une feuille se détache, la goutte tombe sur le drop, éclaboussure.
  pin(at('opening', 40), F.leaves, 0.2, 'une feuille se détache', 24),
  pin(at('opening', DROP_F), F.drop, 0.75, 'goutte touche la terre', 20),
  pin(at('opening', DROP_F + 1), F.splash, 0.32, 'éclaboussure', 30),
  pin(at('opening', DROP_F + 5), F.twinkle, 0.22, 'le logo se pose', 45),
  // 2. Aujourd'hui (joué accéléré : positions en images de conception, converties par at()).
  pin(at('today', 2), F.whoosh, 0.32, 'téléphone monte', 14),
  pin(at('today', 52), F.swish, 0.3, 'notif glisse', 12),
  pin(at('today', 84), F.swish, 0.2, 'étiquette « 1 notif pour toutes »', 12),
  pin(at('today', 112), F.swish, 0.16, 'étiquette « Fait en un tap »', 12),
  pin(S.verify.from - 2, F.whoosh, 0.42, 'fouet vers Vérifier', 14),
  // 3. Vérifier : l'appui, le badge, le rythme qui passe à 17 j.
  pin(at('verify', 58), F.switchClick, 0.55, 'appui « Encore humide »', 8),
  pin(at('verify', 70), F.key, 0.22, 'badge +4 j', 8),
  pin(at('verify', 94), F.key, 0.28, 'odomètre se pose sur 17 j', 8),
  pin(S.names.from + 4, F.swish, 0.3, 'fond sarcelle pousse', 12),
  // 4. Noms : chaque pilule claque (deux échantillons alternés), de plus en plus vite, puis « aucune plante. ».
  ...PILL_AT.map((t, k) =>
    pin(S.names.from + t + 3, k % 2 ? F.key : F.switchClick, [0.42, 0.3, 0.36, 0.26, 0.32][k], `pilule ${k + 1}`, 8),
  ),
  pin(S.names.from + NAMES_FIN + 4, F.swish, 0.34, '« aucune plante. »', 12),
  // 5. Champ de 150 plantes : feuillage, montée vers le compteur, coup sourd à 150.
  pin(at('field', 4), F.leaves, 0.3, 'la première plante pousse', 24),
  pin(at('field', 40), F.leaves, 0.26, 'la vague de plantes', 30),
  pin(at('field', FIELD_LAND), F.riser, 0.3, 'montée vers 150', 72),
  pin(at('field', FIELD_LAND - 1), F.kick, 0.3, 'compteur claque sur 150', 12),
  // 6. Liste : le téléphone entre par la droite.
  pin(at('list', 7), F.passBy, 0.34, 'téléphone entre', 24),
  // 7. Journal : le téléphone monte, la photo est « prise », une photo à chaque fois sur la frise.
  pin(at('journal', 8), F.swish, 0.22, 'téléphone monte', 12),
  pin(at('journal', 44), F.shutter, 0.6, 'déclic : la photo devient la première carte', 10),
  ...[1, 2, 3, 4].map((i) => pin(at('journal', popFrameOf(i) + 2), F.shutter, [0.38, 0.32, 0.36, 0.52][i - 1], `déclic carte ${i + 1}`, 8)),
  pin(at('journal', 120), F.passBy, 0.28, 'travelling de la frise', 24),
  // 8. Sélecteur : le téléphone monte, chaque ligne s'enclenche, bascule en mode sombre.
  pin(S.picker.from + 6, F.whoosh, 0.3, 'téléphone monte', 14),
  ...[0, 1, 2, 3, 4].map((k) =>
    pin(S.picker.from + PICKER_S0 + k * PICKER_STEP + 3, k % 2 ? F.key : F.switchClick, [0.34, 0.26, 0.3, 0.22, 0.26][k], `cran ${k + 2}`, 8),
  ),
  pin(S.picker.from + PICKER_S0 + 4 * PICKER_STEP + 6, F.swish, 0.3, 'balayage mode sombre', 12),
  // 9. Outro : montée → tampon du logo → scintillement (riser → impact → sparkle).
  pin(S.outro.from + 4, F.passBy, 0.3, 'les éléments volent vers le centre', 24),
  pin(S.outro.from + Math.round(2 * BEAT), F.riser, 0.32, 'montée vers le tampon', 72),
  pin(S.outro.from + Math.round(2 * BEAT), F.thump, 0.46, 'tampon du logo', 45),
  pin(S.outro.from + Math.round(2 * BEAT) + 16, F.twinkle, 0.42, 'la feuille du logo pousse', 75),
  pin(S.outro.from + Math.round(2 * BEAT) + 37, F.switchClick, 0.32, 'appel à l’action', 8),
];
