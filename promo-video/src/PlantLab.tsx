import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Plant, type Species } from './components/Plant';
import { C, FONT } from './theme';
import { useFonts } from './Fonts';

const ALL: Species[] = ['monstera', 'snake', 'pilea', 'fern', 'cactus', 'pothos', 'calathea'];

export const PlantLab: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.background }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', padding: 40, gap: 30, alignItems: 'flex-end' }}>
        {ALL.map((s, i) => (
          <div key={s} style={{ textAlign: 'center' }}>
            <Plant species={s} growth={1} frame={f} seed={i + 1} size={300} />
            <div style={{ fontFamily: FONT.sans, fontSize: 24, color: C.onSurface }}>{s}</div>
          </div>
        ))}
        <Plant species="monstera" growth={1} wilt={0.6} frame={f} seed={1} size={300} />
      </div>
    </AbsoluteFill>
  );
};
