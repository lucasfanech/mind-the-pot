// Plan 3 (radial-ripple-phone-chips) : ondes concentriques qui respirent, le téléphone monte en 3D avec le vrai écran
// « Aujourd'hui » qui défile seul, la notification groupée du matin glisse en haut, deux puces sortent de part et d'autre.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useSceneFrame } from '../lib/time';
import { C } from '../theme';
import { EASE, mix, ramp, softShadow, velocity } from '../lib/motion';
import { Chip, Ico, Notif, Paper, Phone, Screen, WordsIn, chipPop } from '../components/kit';
import { designDur } from '../timeline';

const DUR = designDur('today'); // durée de conception (le plan est joué accéléré, voir timeline.ts)
const RINGS = [
  { size: 2500, color: '#CFDCDA' },
  { size: 1950, color: '#D8E3E1' },
  { size: 1400, color: '#E2EAE8' },
  { size: 900, color: '#ECF1EF' },
].map((r, i) => ({ ...r, phase: i * 1.7 }));

const exitX = (f: number) => -1300 * ramp(f, DUR - 9, 9, EASE.exit);

export const Today: React.FC = () => {
  const f = useSceneFrame();
  const t = f / (DUR - 1);
  const rise = ramp(f, -10, 30, EASE.snappy); // pré-lancé : le téléphone est déjà en route à la coupe
  const drift = ramp(f, 20, DUR - 20, EASE.smooth);
  const pose = {
    x: 540 + exitX(f),
    y: 1190 + (1 - rise) * 820,
    w: 580,
    rx: mix(28, 7, rise),
    ry: mix(-24, -9, rise) + 6 * drift,
    rz: mix(-6, 0, rise),
  };
  // Défilement automatique, uniforme (lecture automatique, sans easing).
  const scroll = 240 * ramp(f, 40, DUR - 60, EASE.linear);
  // Notification (vectorielle, plus large que le téléphone pour rester lisible) : tombe du haut sur l'écran.
  const nIn = ramp(f, 46, 16, EASE.snappy);
  const nY = mix(-260, 610, nIn);
  const nPress = 1 + 0.03 * Math.sin(ramp(f, 58, 8, EASE.out) * Math.PI);
  const vx = Math.abs(velocity(exitX, f));

  return (
    <AbsoluteFill>
      <Paper />
      {RINGS.map(({ size, color, phase }, i) => (
        <div key={i} style={{
          position: 'absolute', left: 540 - size / 2, top: 1190 - size / 2, width: size, height: size, borderRadius: '50%',
          background: `linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 42%), ${color}`,
          boxShadow: `inset 0 2px 0 rgba(255,255,255,0.85), 0 0 0 1.5px rgba(255,255,255,0.5), 0 10px 40px rgba(20,60,56,${0.05 + i * 0.015})`,
          transform: `scale(${(1 + 0.06 * Math.sin(t * Math.PI * 2 * 1.5 + phase)).toFixed(5)})`,
        }} />
      ))}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 40% 30% at 50% 62%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)' }} />

      <div style={{ position: 'absolute', left: 60, right: 60, top: 250 }}>
        <WordsIn words={['Un', 'seul', 'rappel,', '\n', { t: 'chaque', italic: true, color: C.primary }, { t: 'matin.', italic: true, color: C.primary }]} start={-4} each={4} size={104} lineHeight={1.02} exitAt={DUR - 10} />
      </div>

      <div style={{ position: 'absolute', inset: 0, filter: vx > 2 ? `blur(${Math.min(14, vx * 0.08)}px)` : undefined }}>
        <Phone pose={pose}>
          <Screen src="today-tall.png" scroll={scroll} cssH={1500} tabbar="tabbar-today.png" />
        </Phone>
        {nIn > 0 && (
          <div style={{ position: 'absolute', left: 190 + exitX(f), top: nY, transform: `scale(${nPress}) rotate(${mix(-4, -1, nIn)}deg)`, opacity: Math.min(1, nIn * 2), borderRadius: 34, boxShadow: softShadow(30, { color: '#1b3a36', strength: 1.3 }) }}>
            <Notif width={700} />
          </div>
        )}
      </div>

      <div style={{ position: 'absolute', left: 96, top: 880, ...chipPop(f, 80, -1, 0), opacity: (chipPop(f, 80, -1, 0).opacity as number) * (1 - ramp(f, DUR - 10, 6, EASE.linear)) }}>
        <Chip icon={<Ico k="bell" size={34} />} size={40}>1 notif pour toutes</Chip>
      </div>
      <div style={{ position: 'absolute', right: 96, top: 1190, ...chipPop(f, 108, 1, 1.8), opacity: (chipPop(f, 108, 1, 1.8).opacity as number) * (1 - ramp(f, DUR - 10, 6, EASE.linear)) }}>
        <Chip icon={<Ico k="water" size={34} />} size={40}>Fait en un tap</Chip>
      </div>
    </AbsoluteFill>
  );
};
