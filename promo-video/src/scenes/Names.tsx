// Plan 5 (pill-slot-cycle) : « N'oublie plus » reste immobile, la pilule roule d'une plante à l'autre
// (une illustration par espèce), puis la phrase se conclut : « N'oublie plus aucune plante. »
import React from 'react';
import { AbsoluteFill, interpolate, Easing, useCurrentFrame } from 'remotion';
import { C, FONT } from '../theme';
import { EASE, mix, ramp, softShadow } from '../lib/motion';
import { Paper, WordsIn } from '../components/kit';
import { Plant, type Species } from '../components/Plant';
import { BEAT, SHOTS } from '../timeline';

const DUR = SHOTS.names.dur;
const PILLS: { label: string; sp: Species }[] = [
  { label: 'ta Monstera', sp: 'monstera' },
  { label: 'ton Pilea', sp: 'pilea' },
  { label: 'ta Fougère', sp: 'fern' },
  { label: 'ton Cactus', sp: 'cactus' },
  { label: 'ta Calathea', sp: 'calathea' },
];
const INTRO = 12;
const STEP = BEAT * 1.5; // 21,8 f : une pilule par temps pointé
const SWAP = 8;
const FIN = 14;
const CYCLE_END = INTRO + PILLS.length * STEP;
const SLOT_Y = 860;

const Pill: React.FC<{ label: string; sp: Species; lift?: number; f: number }> = ({ label, sp, lift = 0, f }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 26, padding: '16px 52px 16px 16px', borderRadius: 999, background: 'linear-gradient(180deg, #FFFFFF 0%, #F4F1EA 100%)', boxShadow: `inset 0 1px 0 #fff, ${softShadow(8 + lift * 30, { color: '#001a18', strength: 1.6 })}`, fontFamily: FONT.sans, fontWeight: 600, fontSize: 78, letterSpacing: '-0.025em', color: C.primary, whiteSpace: 'nowrap' }}>
    <span style={{ width: 124, height: 124, borderRadius: 62, background: C.surfaceVariant, display: 'inline-flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'hidden', flex: 'none' }}>
      <Plant species={sp} growth={1} frame={f} seed={2} size={106} style={{ marginBottom: -8 }} />
    </span>
    {label}
  </div>
);

const inYAt = (bf: number) => mix(130, 0, ramp(bf, 0, SWAP, EASE.snappy));
const outYAt = (bf: number) => mix(0, -140, ramp(bf, 0, SWAP - 1, EASE.exit));

export const Names: React.FC = () => {
  const f = useCurrentFrame();
  // Le fond sarcelle pousse l'écran précédent par le bas.
  const wipe = ramp(f, 0, 10, EASE.snappy);
  const rel = f - INTRO;
  const idx = Math.max(0, Math.min(Math.floor(rel / STEP), PILLS.length - 1));
  const bf = rel - idx * STEP;
  const fin = f >= CYCLE_END;

  let slot: React.ReactNode = null;
  if (!fin && rel >= 0) {
    const inc = PILLS[idx];
    const out = idx > 0 ? PILLS[idx - 1] : null;
    const inT = ramp(bf, 0, SWAP, EASE.snappy);
    const outT = ramp(bf, 0, SWAP - 1, EASE.exit);
    const inV = Math.abs(inYAt(bf + 0.5) - inYAt(bf - 0.5));
    const outV = Math.abs(outYAt(bf + 0.5) - outYAt(bf - 0.5));
    slot = (
      <div style={{ position: 'relative', perspective: 1400, display: 'flex', justifyContent: 'center' }}>
        {out && outT < 1 && (
          <div style={{ position: 'absolute', top: 0, transformOrigin: '50% 100%', transform: `translateY(${outYAt(bf)}px) rotateX(${34 * outT}deg) scale(${mix(1, 0.94, outT)})`, opacity: 1 - outT, filter: outV > 0.6 ? `blur(${Math.min(10, outV * 0.35)}px)` : undefined }}>
            <Pill label={out.label} sp={out.sp} lift={outT} f={f} />
          </div>
        )}
        <div style={{ transformOrigin: '50% 0%', transform: `translateY(${inYAt(bf)}px) rotateX(${-38 * (1 - inT)}deg) scale(${mix(0.94, 1, inT)})`, opacity: idx === 0 ? inT : Math.min(1, inT * 1.6), filter: inV > 0.6 ? `blur(${Math.min(12, inV * 0.4)}px)` : undefined }}>
          <Pill label={inc.label} sp={inc.sp} lift={1 - inT} f={f} />
        </div>
      </div>
    );
  } else if (fin) {
    const lastOut = ramp(f, CYCLE_END, 7, EASE.exit);
    const finT = interpolate(f, [CYCLE_END, CYCLE_END + FIN], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.4)) });
    slot = (
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
        {lastOut < 1 && (
          <div style={{ position: 'absolute', top: 0, transform: `translateY(${-140 * lastOut}px)`, opacity: 1 - lastOut }}>
            <Pill label={PILLS[PILLS.length - 1].label} sp={PILLS[PILLS.length - 1].sp} lift={lastOut} f={f} />
          </div>
        )}
        <div style={{ marginTop: 10, transform: `translateY(${(1 - finT) * 90}px)`, opacity: Math.min(1, finT * 1.4), fontFamily: FONT.serifItalic, fontWeight: 600, fontSize: 132, color: C.inversePrimary, letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
          aucune plante.
        </div>
      </div>
    );
  }

  return (
    <AbsoluteFill style={{ transform: `translateY(${(1 - wipe) * 1920}px)` }}>
      <Paper tone="teal" light={{ x: 0.5, y: 0.4 }} />
      {/* petites pousses qui sortent du bas, en écho */}
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <div key={k} style={{ position: 'absolute', left: 30 + k * 150, top: 1600 + (k % 2) * 40, opacity: 0.22 }}>
          <Plant species={(['snake', 'pilea', 'fern', 'cactus', 'calathea', 'pothos', 'monstera'] as Species[])[k]} growth={ramp(f, 20 + k * 10, 60, EASE.out)} frame={f} seed={k + 9} size={150} showPot={false} />
        </div>
      ))}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 560 }}>
        <WordsIn words={['N’oublie', 'plus']} start={2} each={5} size={136} color={C.background} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: SLOT_Y }}>{slot}</div>
    </AbsoluteFill>
  );
};
