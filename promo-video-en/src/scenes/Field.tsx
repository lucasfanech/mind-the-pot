// Plan 6 (radial-wave + odomètre continu de list-stack-press) : une plante au centre, puis une vague de
// 150 plantes qui poussent depuis elle ; le compteur roule de 1 à 150 au rythme de la vague.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useSceneFrame } from '../lib/time';
import { C, FONT } from '../theme';
import { EASE, clamp, hash01, ramp } from '../lib/motion';
import { Odometer, Paper, WordsIn } from '../components/kit';
import { Plant, type Species } from '../components/Plant';
import { BEAT, SHOTS } from '../timeline';

const DUR = SHOTS.field.dur;
const COLS = 15;
const ROWS = 10;
const CELL_W = 1040 / COLS;
const CELL_H = 104;
const TOP = 700;
const CC = 7; // colonne de la source
const CR = 4; // rangée de la source
const MAXD = Math.hypot(7, 5.5);
const SP: Species[] = ['monstera', 'snake', 'pilea', 'fern', 'cactus', 'pothos', 'calathea'];

const WAVE0 = 4; // la vague part presque tout de suite (pas de plan vide à « 1 plante »)
const TRAVEL = 16; // pousse de chaque plante
/** Le compteur claque sur 150 sur le temps 5 du plan. */
export const FIELD_LAND = Math.round(5 * BEAT);
const WAVE_SPAN = FIELD_LAND - WAVE0 - TRAVEL; // durée de propagation (53 f)

const startOf = (c: number, r: number) => {
  if (c === CC && r === CR) return -8; // la première plante est déjà en train de pousser à l'image 0
  const d = Math.hypot(c - CC, (r - CR) * 1.1) / MAXD;
  return WAVE0 + d * WAVE_SPAN + hash01(c * 17 + r * 3) * 3;
};

const PLANTS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const c = i % COLS;
  const r = Math.floor(i / COLS);
  return { c, r, i, start: startOf(c, r), sp: SP[Math.floor(hash01(i * 7.7 + 1) * SP.length)], g: 0.65 + hash01(i * 3.1) * 0.35 };
});
const ORDER = [...PLANTS].sort((a, b) => a.start - b.start);
const LAND = FIELD_LAND;

/** Nombre de plantes apparues (continu) : chaque plante compte quand sa pousse est à moitié. */
const countAt = (f: number) => {
  let n = 0;
  for (const p of ORDER) n += clamp((f - p.start - TRAVEL * 0.4) / 3, 0, 1);
  return n;
};

export const Field: React.FC = () => {
  const f = useSceneFrame();
  const count = Math.max(1, Math.min(150, countAt(f)));
  const vel = Math.abs(countAt(f + 0.5) - countAt(f - 0.5));
  const landed = f >= LAND - 2;
  const slam = landed ? 1 + 0.1 * (1 - ramp(f, LAND - 2, 12, EASE.out)) : 1;
  const push = 1 + 0.045 * ramp(f, 0, DUR, EASE.smooth);
  const intro = ramp(f, -5, 10, EASE.out);

  return (
    <AbsoluteFill>
      <Paper light={{ x: 0.5, y: 0.45 }} />
      {/* compteur */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 250, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 26, opacity: intro, transform: `scale(${slam})`, transformOrigin: '50% 80%' }}>
        <span style={{ display: 'inline-flex', color: C.primary, lineHeight: 1 }}>
          <Odometer value={count} digits={3} size={230} color={C.primary} vel={vel} />
        </span>
        <span style={{ fontFamily: FONT.serif, fontWeight: 600, fontSize: 110, color: C.onSurface, marginBottom: 26, letterSpacing: '-0.02em' }}>{Math.round(count) >= 2 ? 'plants' : 'plant'}</span>
      </div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 540 }}>
        <WordsIn words={['Each', 'at', { t: 'its', italic: true, color: C.accent }, { t: 'own', italic: true, color: C.accent }, { t: 'pace.', italic: true, color: C.accent }]} start={LAND - 8} each={3} size={76} color={C.onSurfaceVariant} />
      </div>
      {/* champ de plantes */}
      <div style={{ position: 'absolute', left: 20, top: TOP, width: 1040, height: CELL_H * ROWS, transform: `scale(${push})`, transformOrigin: `${CC * CELL_W + CELL_W / 2}px ${CR * CELL_H}px` }}>
        {PLANTS.map((p) => {
          const pr = ramp(f, p.start, TRAVEL, EASE.linear);
          if (pr <= 0) return null;
          const pop = pr * (1 + 0.35 * Math.sin(pr * Math.PI));
          const hero = p.c === CC && p.r === CR;
          const size = hero ? 96 : 66;
          const jx = (hash01(p.i * 2.3) - 0.5) * 12;
          const jy = (hash01(p.i * 5.1) - 0.5) * 10;
          return (
            <div key={p.i} style={{ position: 'absolute', left: p.c * CELL_W + CELL_W / 2 - size / 2 + jx, top: p.r * CELL_H + CELL_H - size * 1.425 + jy, transform: `scale(${pop})`, transformOrigin: `50% ${size * 1.425}px` }}>
              <Plant species={hero ? 'monstera' : p.sp} growth={Math.min(1, pr * 1.2) * p.g + (hero ? 0.35 : 0)} frame={f} seed={p.i + 3} size={size} sway={2.5} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
