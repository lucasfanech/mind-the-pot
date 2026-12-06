// Plan 9 (picker-carousel-feature-cycle) : sélecteur vertical aimanté, la pilule reste fixe et les fonctionnalités
// la traversent ; l'écran du téléphone suit chaque arrêt. La dernière (« Mode sombre ») bascule le décor en sombre.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { C, FONT } from '../theme';
import { EASE, bezier, clamp, mix, mixColor, ramp, softShadow } from '../lib/motion';
import { Ico, Paper, Phone, Screen } from '../components/kit';
import { BEAT, SHOTS } from '../timeline';

const DUR = SHOTS.picker.dur;
type IcoK = React.ComponentProps<typeof Ico>['k'];
// Aucune zone vide de l'app à l'écran : chaque capture est cadrée sur du contenu (barre d'onglets épinglée en bas).
const ITEMS: { label: string; ico: IcoK; screen: React.ReactNode; dark?: boolean }[] = [
  { label: 'Chaque soin, son rythme', ico: 'leaf', screen: <Screen src="plante-edit-tall.png" scroll={280} cssH={2400} /> },
  { label: 'Un calendrier clair', ico: 'calendar', screen: <Screen src="calendrier.png" pinTabbar /> },
  { label: 'Un suivi sans culpabilité', ico: 'chart', screen: <Screen src="suivi.png" pinTabbar /> },
  { label: '55 fiches de soin', ico: 'book', screen: <Screen src="catalogue.png" /> },
  { label: '12 guides pas à pas', ico: 'list', screen: <Screen src="guides.png" /> },
  { label: 'Mode Plant-Sitter', ico: 'key', screen: <Screen src="plant-sitter.png" /> },
  { label: 'Mode sombre', ico: 'moon', screen: <Screen src="today-dark.png" pinTabbar dark />, dark: true },
];
/** Un arrêt tous les 2 temps (~1 s) : assez long pour lire la ligne et voir l'écran. */
export const PICKER_S0 = 2 * BEAT;
export const PICKER_STEP = 2 * BEAT;
const S0 = PICKER_S0;
const STEP = PICKER_STEP;
const HOLD = 0.55;
const OUT_QUINT = bezier(0.22, 1, 0.36, 1);
const ROW = 92;
const TOP = 250;

const posAt = (f: number) => {
  let p = 0;
  for (let k = 0; k < ITEMS.length - 1; k++) {
    const local = (f - (S0 + k * STEP)) / STEP;
    p += OUT_QUINT(clamp(local / (1 - HOLD), 0, 1));
  }
  return p;
};

export const Picker: React.FC = () => {
  const f = useCurrentFrame();
  const pos = posAt(f);
  const dark = clamp(pos - (ITEMS.length - 2), 0, 1);
  const enter = ramp(f, -4, 16, EASE.snappy); // pré-lancée : pas d'image vide à la coupe
  const cur = Math.min(ITEMS.length - 1, Math.floor(pos));
  const frac = pos - cur;
  const land = (() => {
    const k = Math.round(pos);
    const local = (f - (S0 + (k - 1) * STEP)) / STEP;
    return k > 0 && local > 1 - HOLD ? Math.sin(Math.min(1, (local - (1 - HOLD)) / (0.6 * HOLD)) * Math.PI) * 0.06 : 0;
  })();
  const ink = mixColor(C.onSurface, '#E4E2DE', dark);
  const pose = { x: 540, y: 1300 + (1 - enter) * 700, w: 500, rx: mix(16, 6, enter), ry: -10 + 18 * ramp(f, 0, DUR, EASE.smooth) };

  return (
    <AbsoluteFill>
      <Paper />
      {/* bascule en mode sombre : balayage diagonal */}
      <div style={{ position: 'absolute', inset: 0, background: C.darkBg, clipPath: `polygon(${mix(-60, 0, dark)}% 0, ${mix(-10, 160, dark)}% 0, ${mix(-60, 100, dark)}% 100%, ${mix(-110, 0, dark)}% 100%)` }} />
      {/* pilule de focus (fixe) */}
      <div style={{ position: 'absolute', left: 70, right: 70, top: TOP + ROW * 2 - 6, height: ROW + 12, borderRadius: 999, background: mixColor('#FFFFFF', C.darkSurface, dark), border: `1.5px solid ${mixColor('#E4E2DE', '#3F4947', dark)}`, boxShadow: softShadow(16, { color: '#1b3a36' }), transform: `scaleY(${1 + land})`, opacity: enter }} />
      {/* liste qui traverse la pilule */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: TOP, height: ROW * 5, overflow: 'hidden', WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 26%, #000 74%, transparent 100%)', opacity: enter }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: ROW * 2 - pos * ROW }}>
          {ITEMS.map((it, i) => {
            const d = Math.abs(i - pos);
            const op = d <= 1 ? mix(1, 0.55, d) : d <= 2 ? mix(0.55, 0.18, d - 1) : 0.1;
            const size = mix(54, 40, Math.min(1, d / 2));
            const icoOp = Math.max(0, 1 - d * 1.6);
            return (
              <div key={i} style={{ height: ROW, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, opacity: op, fontFamily: FONT.sans, fontWeight: 600, fontSize: size, letterSpacing: '-0.02em', color: d < 0.5 ? mixColor(C.primary, C.inversePrimary, dark) : ink, whiteSpace: 'nowrap' }}>
                <span style={{ width: 58 * icoOp, height: 58, borderRadius: 29, background: mixColor(C.primary, C.inversePrimary, dark), display: 'inline-flex', alignItems: 'center', justifyContent: 'center', opacity: icoOp, overflow: 'hidden' }}>
                  <Ico k={it.ico} size={34} color={dark > 0.5 ? C.darkBg : '#fff'} />
                </span>
                {it.label}
              </div>
            );
          })}
        </div>
      </div>
      {/* téléphone : l'écran suit le sélecteur */}
      <Phone pose={pose} dark={ITEMS[Math.round(pos)].dark}>
        <div style={{ position: 'absolute', inset: 0, transform: `translateX(${-frac * 120}px)`, filter: frac > 0.01 ? `brightness(${1 - frac * 0.25})` : undefined }}>{ITEMS[cur].screen}</div>
        {cur + 1 < ITEMS.length && frac > 0.001 && (
          <div style={{ position: 'absolute', inset: 0, transform: `translateX(${(1 - frac) * 390}px)`, boxShadow: '-12px 0 30px rgba(0,0,0,0.12)' }}>{ITEMS[cur + 1].screen}</div>
        )}
      </Phone>
    </AbsoluteFill>
  );
};
