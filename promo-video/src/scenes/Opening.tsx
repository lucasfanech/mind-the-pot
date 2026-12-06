// Plans 1–2 : accroche (la Monstera fane, « Ta plante a soif. ») puis, sur le drop, une goutte la réveille
// et la marque se pose (anneau tracé, lettres pressées, sous-titre machine à écrire, tenue ≥ 1 s).
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, FONT } from '../theme';
import { EASE, clamp, mix, mixColor, ramp, springAt } from '../lib/motion';
import { Plant, Drop } from '../components/Plant';
import { AppIcon, Paper, WordsIn } from '../components/kit';
import { DROP_F } from '../timeline';

const PLANT_SIZE = 700;
const POT_BOTTOM_Y = 1660;
const plantTop = (size: number, bottom: number) => bottom - size * 0.175 - size * 1.25; // haut du SVG
const SOIL_Y = plantTop(PLANT_SIZE, POT_BOTTOM_Y) + PLANT_SIZE * 1.05; // niveau de la terre (y = 0 du repère Plant)

const WORD = 'Mind the Pot';
const KICKER = 'Le compagnon calme de tes plantes';

export const Opening: React.FC = () => {
  const f = useCurrentFrame();
  const d = f - DROP_F; // frames depuis le drop

  // Flétrissement pendant l'accroche, puis réveil en ressort au drop.
  const wiltHook = 0.12 + 0.86 * ramp(f, 4, 96, EASE.swift);
  const revive = d >= 0 ? springAt(f, DROP_F + 1, { damping: 11, stiffness: 120 }) : 0;
  const wilt = d >= 0 ? clamp(wiltHook * (1 - revive), -0.15, 1) : wiltHook;

  // Poussée de caméra lente pendant l'accroche, petit coup au drop (impact plein cadre n°1).
  const push = 1 + 0.05 * ramp(f, 0, DROP_F, EASE.linear);
  const punch = d >= 0 && d < 10 ? 1 + 0.035 * (1 - ramp(f, DROP_F, 10, EASE.out)) : 1;

  // Après le drop, la plante descend et rétrécit pour laisser la place au logo.
  const settle = ramp(f, DROP_F + 6, 30, EASE.smooth);
  const pScale = mix(1, 0.52, settle);
  const pY = mix(0, 210, settle);

  // Feuille qui tombe (une seule, pendant l'accroche).
  const leafT = ramp(f, 58, 50, EASE.linear);
  const leafY = mix(860, 1560, leafT * leafT);
  const leafX = 330 + Math.sin(leafT * 7) * 60;

  // Goutte : naît sous le sous-titre (elle ne le traverse pas), chute accélérée jusqu'à la terre pile sur le drop.
  const dropT = ramp(f, DROP_F - 18, 18, (t) => t * t);
  const dropY = mix(770, SOIL_Y - 60, dropT);
  const dropIn = ramp(f, DROP_F - 18, 4, EASE.out);

  // Éclaboussure.
  const splash = d >= 0 ? ramp(f, DROP_F, 26, EASE.out) : 0;

  // Marque.
  const brandOut = ramp(f, DROP_F + 106, 8, EASE.exit);
  const iconIn = springAt(f, DROP_F + 4, { damping: 14, stiffness: 160 });
  const ringDraw = ramp(f, DROP_F + 8, 20, EASE.swift);
  const leafGrow = ramp(f, DROP_F + 18, 16, EASE.land);
  const kStart = DROP_F + 50;
  const typed = Math.floor(clamp((f - kStart) / 0.95, 0, KICKER.length));
  const cursorOn = f < kStart + KICKER.length * 0.95 + 26 ? Math.floor(f / 4) % 2 === 0 : false;

  return (
    <AbsoluteFill>
      <Paper light={{ x: 0.5, y: 0.3 }} />
      {/* halo derrière la plante, qui se réchauffe au réveil */}
      <div style={{ position: 'absolute', left: 540 - 520, top: 820, width: 1040, height: 900, borderRadius: '50%', background: `radial-gradient(circle, ${mixColor('#E6DCC8', '#DBE4E3', d >= 0 ? revive : 0)} 0%, rgba(251,249,245,0) 68%)`, opacity: 0.9 }} />

      <AbsoluteFill style={{ transform: `scale(${push * punch})`, transformOrigin: '50% 60%' }}>
        {/* plante */}
        <div style={{ position: 'absolute', left: 540 - PLANT_SIZE / 2, top: plantTop(PLANT_SIZE, POT_BOTTOM_Y), transform: `translateY(${pY}px) scale(${pScale})`, transformOrigin: `50% ${PLANT_SIZE * 1.25 + PLANT_SIZE * 0.175}px` }}>
          <Plant species="monstera" growth={1} wilt={wilt} frame={f} seed={5} size={PLANT_SIZE} sway={d >= 0 ? 2.2 : 1.2} />
          {/* ondes de l'éclaboussure sur la terre */}
          {d >= 0 && splash < 1 && [0, 1].map((k) => {
            const s = ramp(f, DROP_F + k * 5, 22, EASE.out);
            return (
              <div key={k} style={{ position: 'absolute', left: PLANT_SIZE / 2 - 60 - s * 110, top: PLANT_SIZE * 1.25 * (420 / 500) - 14 - s * 18, width: 120 + s * 220, height: 30 + s * 36, borderRadius: '50%', border: `4px solid ${C.inversePrimary}`, opacity: (1 - s) * 0.9 }} />
            );
          })}
        </div>
        {/* feuille qui tombe */}
        {f >= 58 && f < 112 && (
          <svg width={70} height={70} viewBox="-35 -60 70 70" style={{ position: 'absolute', left: leafX, top: leafY, transform: `rotate(${leafT * 300}deg)`, opacity: 1 - ramp(f, 100, 10, EASE.linear) }}>
            <path d="M0 0 C 26 -6 28 -40 0 -56 C -28 -40 -26 -6 0 0 Z" fill={C.wilt} />
          </svg>
        )}
        {/* goutte */}
        {f >= DROP_F - 22 && f < DROP_F + 1 && (
          <div style={{ position: 'absolute', left: 540 - 30, top: dropY, opacity: dropIn, transform: `scale(${mix(0.4, 1, dropIn)}) scaleY(${1 + dropT * 0.35})` }}>
            <Drop size={60} color={C.primaryContainer} />
          </div>
        )}
        {/* gouttelettes */}
        {d >= 0 && d < 24 && [-1, -0.4, 0.4, 1].map((k, i) => {
          const t = ramp(f, DROP_F, 22, EASE.out);
          return <div key={i} style={{ position: 'absolute', left: 540 + k * 120 * t - 8, top: SOIL_Y - 40 - Math.sin(t * Math.PI) * (90 + i * 12), width: 16, height: 20, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', background: C.primaryContainer, opacity: 1 - t }} />;
        })}
      </AbsoluteFill>

      {/* Accroche */}
      {d < 0 && (
        <div style={{ position: 'absolute', left: 70, right: 70, top: 280 }}>
          <WordsIn words={['Ta', 'plante', '\n', 'a', { t: 'soif.', italic: true, color: C.accent }]} start={2} each={5} size={150} lineHeight={1.0} exitAt={DROP_F - 6} />
          <WordsIn words={['Et', 'elle', 'ne', 'peut', 'pas', '\n', 'te', 'le', 'dire.']} start={40} each={3} size={64} color={C.onSurfaceVariant} lineHeight={1.15} style={{ marginTop: 36 }} exitAt={DROP_F - 6} />
        </div>
      )}

      {/* Marque */}
      {d >= 0 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', opacity: 1 - brandOut, transform: `translateY(${-brandOut * 40}px) scale(${1 - brandOut * 0.1})` }}>
          <div style={{ display: 'inline-block', transform: `scale(${0.6 + 0.4 * iconIn})`, opacity: clamp(iconIn * 2, 0, 1), filter: 'drop-shadow(0 26px 40px rgba(20,40,36,0.28))' }}>
            <AppIcon size={250} draw={ringDraw} leaf={leafGrow} />
          </div>
          <div style={{ marginTop: 44, fontFamily: FONT.serif, fontWeight: 600, fontSize: 138, color: C.onSurface, letterSpacing: '-0.025em', lineHeight: 1 }}>
            {WORD.split('').map((ch, i) => {
              const p = ramp(f, DROP_F + 22 + i * 2.2, 12, EASE.out);
              return (
                <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre', opacity: p, transform: `scale(${mix(1.6, 1, p)})`, transformOrigin: '50% 100%', filter: p < 0.99 ? `blur(${(1 - p) * 6}px)` : undefined }}>{ch}</span>
              );
            })}
          </div>
          <div style={{ marginTop: 30, fontFamily: FONT.sans, fontWeight: 500, fontSize: 46, color: C.primary, letterSpacing: '-0.01em', height: 60 }}>
            {KICKER.slice(0, typed)}
            <span style={{ display: 'inline-block', width: 4, height: 46, marginLeft: 4, verticalAlign: -6, background: C.accent, opacity: f >= kStart && cursorOn ? 1 : 0 }} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
