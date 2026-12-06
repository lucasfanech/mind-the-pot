// Plan 7 (scroll-brake-moves) : téléphone incliné, la vraie liste « Mes plantes » (42 plantes, 7 pièces)
// défile vite puis freine et se pose sur la pièce « Cuisine ».
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useSceneFrame } from '../lib/time';
import { C } from '../theme';
import { EASE, bezier, mix, ramp, velocity } from '../lib/motion';
import { Paper, Phone, Screen, WordsIn } from '../components/kit';
import { designDur } from '../timeline';

const DUR = designDur('list'); // durée de conception (le plan est joué accéléré, voir timeline.ts)
const BRAKE = bezier(0.08, 0.62, 0.16, 1); // départ très rapide, long freinage exponentiel
const scrollAt = (f: number) => 1240 * ramp(f, 8, 62, BRAKE);

export const List: React.FC = () => {
  const f = useSceneFrame();
  const enter = ramp(f, -4, 14, EASE.snappy); // pré-lancée : pas d'image vide à la coupe
  const scroll = scrollAt(f);
  const v = Math.abs(velocity(scrollAt, f));
  const pose = { x: 540 + (1 - enter) * 900, y: 1210, w: 600, rx: 8, ry: mix(-26, 14, enter) - 6 * ramp(f, 14, DUR, EASE.smooth), rz: 0 };
  return (
    <AbsoluteFill>
      <Paper light={{ x: 0.3, y: 0.3 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 640, height: 1200, background: `radial-gradient(ellipse 50% 45% at 50% 50%, ${C.surfaceVariant} 0%, rgba(219,228,227,0) 100%)` }} />
      <div style={{ position: 'absolute', left: 60, right: 60, top: 260 }}>
        <WordsIn words={['42', 'plantes,', '\n', { t: 'rangées', italic: true, color: C.primary }, { t: 'par', italic: true, color: C.primary }, { t: 'pièce.', italic: true, color: C.primary }]} start={2} each={3} size={104} lineHeight={1.02} exitAt={DUR - 6} />
      </div>
      <Phone pose={pose}>
        <Screen src="plantes-tall.png" scroll={scroll} cssH={2600} tabbar="tabbar-plantes.png" style={{ filter: v > 4 ? `blur(${Math.min(2.2, v * 0.04)}px)` : undefined }} />
      </Phone>
    </AbsoluteFill>
  );
};
