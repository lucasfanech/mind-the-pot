// Plan 4 (segmented-thumb-hero) : la commande « Sèche, j'arrose | Encore humide » en très grand,
// un doigt touche « Encore humide », le curseur glisse en 8 f, « +4 j » saute, et le rythme roule de 13 j à 17 j
// (valeurs réelles de l'écran « Vérifie la terre » capturé pour la Monstera).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useSceneFrame } from '../lib/time';
import { C, FONT } from '../theme';
import { EASE, bezier, clamp, mix, mixColor, ramp, softShadow, springAt } from '../lib/motion';
import { Ico, Odometer, Paper, WordsIn } from '../components/kit';
import { Plant } from '../components/Plant';
import { designDur } from '../timeline';

const DUR = designDur('verify'); // durée de conception (le plan est joué accéléré, voir timeline.ts)
const CW = 960;
const CH = 190;
const CX = 540 - CW / 2;
const CY = 700;
const INSET = 14;
const SEG = (CW - INSET * 2) / 2;

const TAP = 58; // frame de l'appui
// Entrée pré-lancée de 4 images : la première image du plan n'est jamais vide.
const enterX = (f: number) => 1200 * (1 - ramp(f, -4, 14, EASE.snappy));

export const Verify: React.FC = () => {
  const f = useSceneFrame();
  const float = springAt(f, 4, { damping: 14, stiffness: 120 });
  const ctrlY = (1 - float) * 200;
  const shadowE = mix(36, 14, float);

  // Doigt : glisse depuis le bas à droite (24 f, ease-out), appui 3 f, relâche 4 f.
  const cur = ramp(f, TAP - 26, 24, EASE.out);
  const tx = CX + INSET + SEG * 1.5 + 30;
  const ty = CY + 40 + CH / 2;
  const fx = mix(1150, tx, cur);
  const fy = mix(1500, ty, cur);
  const press = f < TAP ? 1 : f < TAP + 3 ? mix(1, 0.86, (f - TAP) / 3) : mix(0.86, 1, ramp(f, TAP + 3, 4, EASE.out));
  const curOut = ramp(f, TAP + 16, 10, EASE.exit);
  const ripple = ramp(f, TAP + 1, 12, bezier(0.25, 0.46, 0.45, 0.94));

  // Curseur de la commande : 8 f, ease-out cubique.
  const thumb = ramp(f, TAP + 1, 8, bezier(0.33, 1, 0.68, 1));
  const thumbCol = mixColor(C.primary, C.statusPostponed, thumb);
  const badge = springAt(f, TAP + 9, { damping: 10, stiffness: 220 });

  // Rythme 13 -> 17 j.
  const rIn = ramp(f, 66, 14, EASE.out);
  const roll = ramp(f, 76, 22, bezier(0.25, 0.8, 0.25, 1));
  const val = 13 + 4 * roll;
  const lineOut = ramp(f, DUR - 8, 8, EASE.exit);

  const seg = (i: number, label: string, icon: 'water' | 'snooze') => {
    const sel = i === 0 ? 1 - thumb : thumb;
    const ink = mixColor(C.onSurface, '#FFFFFF', sel);
    return (
      <div style={{ position: 'absolute', left: INSET + SEG * i, top: INSET, width: SEG, height: CH - INSET * 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontFamily: FONT.sans, fontWeight: 600, fontSize: 46, color: ink, letterSpacing: '-0.015em', whiteSpace: 'nowrap' }}>
        <Ico k={icon} size={46} color={ink} />
        {label}
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ transform: `translateX(${enterX(f)}px)` }}>
      <Paper light={{ x: 0.5, y: 0.35 }} />
      <div style={{ position: 'absolute', left: 60, right: 60, top: 290, opacity: 1 - lineOut }}>
        <WordsIn words={['Soil', 'still', '\n', { t: 'moist?', italic: true, color: C.statusPostponed }]} start={0} each={4} size={112} lineHeight={1.0} />
      </div>

      {/* commande segmentée */}
      <div style={{ position: 'absolute', left: CX, top: CY + 40, width: CW, height: CH, transform: `translateY(${ctrlY}px)`, borderRadius: CH / 2, background: '#FFFFFF', boxShadow: `inset 0 1px 0 #fff, 0 0 0 1.5px rgba(27,28,26,0.08), ${softShadow(shadowE, { color: '#1b3a36', strength: 1.15 })}` }}>
        <div style={{ position: 'absolute', left: INSET + SEG * thumb, top: INSET, width: SEG, height: CH - INSET * 2, borderRadius: CH, background: thumbCol, boxShadow: softShadow(6, { color: '#0b2421' }) }} />
        {seg(0, 'Dry, I’ll water', 'water')}
        {seg(1, 'Still moist', 'snooze')}
        {/* +4 days */}
        <div style={{ position: 'absolute', left: INSET + SEG * 1.5 - 130, top: -96, width: 260, height: 84, borderRadius: 42, background: C.statusPostponedContainer, color: C.statusPostponed, fontFamily: FONT.mono, fontWeight: 500, fontSize: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${badge})`, transformOrigin: '50% 100%', opacity: clamp(badge * 3, 0, 1), boxShadow: softShadow(10, { color: '#1B2C35' }) }}>
          +4 days
        </div>
        {/* onde de l'appui */}
        {f > TAP && ripple < 1 && (
          <div style={{ position: 'absolute', left: tx - CX - 70 * ripple - 10, top: CH / 2 - 70 * ripple - 10, width: 20 + 140 * ripple, height: 20 + 140 * ripple, borderRadius: '50%', border: `4px solid ${C.accent}`, opacity: 1 - ripple }} />
        )}
      </div>

      {/* doigt (indicateur tactile) */}
      <div style={{ position: 'absolute', left: fx - 46, top: fy - 46, width: 92, height: 92, borderRadius: 46, background: 'transparent', border: `5px solid ${C.onSurface}`, boxShadow: softShadow(16), transform: `scale(${press})`, opacity: cur * (1 - curOut) }} />

      {/* rythme */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center', opacity: rIn * (1 - lineOut), transform: `translateY(${(1 - rIn) * 30}px)` }}>
        <div style={{ fontFamily: FONT.sans, fontWeight: 500, fontSize: 42, color: C.onSurfaceVariant }}>Monstera watering rhythm</div>
        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 28, fontFamily: FONT.serif, fontWeight: 600, fontSize: 150, color: C.onSurface, lineHeight: 1 }}>
          <span style={{ color: C.outline }}>13<span style={{ fontSize: 64, marginLeft: 12 }}>days</span></span>
          <svg width={110} height={80} viewBox="0 0 110 80" style={{ marginBottom: 34 }}><path d="M6 40 H96 M72 16 L98 40 L72 64" stroke={C.accent} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span style={{ display: 'inline-flex', alignItems: 'flex-end', color: C.primary }}>
            <Odometer value={val} digits={2} size={150} color={C.primary} />
            <span style={{ marginLeft: 12, fontSize: 64, marginBottom: 12 }}>days</span>
          </span>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 1330 }}>
        <WordsIn words={['The', 'rhythm', 'adjusts', 'on', 'its', 'own.']} start={98} each={3} size={64} color={C.onSurfaceVariant} exitAt={DUR - 8} />
      </div>
      {/* petite plante qui patiente (terre encore humide = pas d'eau) */}
      <div style={{ position: 'absolute', left: 540 - 125, top: 1470, opacity: 1 - lineOut }}>
        <Plant species="monstera" growth={0.55 + 0.45 * ramp(f, 10, 50, EASE.out)} frame={f} seed={3} size={250} />
      </div>
    </AbsoluteFill>
  );
};
