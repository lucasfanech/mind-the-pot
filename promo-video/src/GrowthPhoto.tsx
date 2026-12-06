// « Photo » de croissance pour le journal photo : la même Monstera à différents stades,
// sur un fond de mur clair et une étagère, cadrée en 4:3 comme le sélecteur de l'app.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Plant } from './components/Plant';
import { C } from './theme';
import { mix } from './lib/motion';

export const GrowthScene: React.FC<{ growth: number; width: number; height: number; frame?: number; light?: number }> = ({
  growth, width, height, frame = 0, light = 0.5,
}) => {
  const size = width * 0.5;
  const leafScale = mix(0.55, 1, growth);
  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden', background: `linear-gradient(180deg, #F4EFE6 0%, #ECE5D8 80%, #D8CBB3 80.2%, #C9BA9E 100%)` }}>
      {/* lumière de fenêtre */}
      <div style={{ position: 'absolute', left: width * (0.05 + light * 0.2), top: -height * 0.2, width: width * 0.5, height: height * 1.1, background: 'linear-gradient(100deg, rgba(255,250,235,0) 0%, rgba(255,250,235,0.55) 40%, rgba(255,250,235,0) 80%)', transform: 'skewX(-14deg)' }} />
      <div style={{ position: 'absolute', left: '50%', bottom: height * 0.1 - size * 0.03, width: size * 0.6, height: size * 0.07, marginLeft: -size * 0.3, borderRadius: '50%', background: 'rgba(60,40,20,0.22)', filter: `blur(${width * 0.012}px)` }} />
      <div style={{ position: 'absolute', left: '50%', bottom: height * 0.1 + size * 0.175, marginLeft: -size / 2 }}>
        <Plant species="monstera" growth={growth} frame={frame} seed={3} size={size} sway={1.2} leafScale={leafScale} />
      </div>
    </div>
  );
};

export const GrowthPhoto: React.FC<{ growth: number }> = ({ growth }) => (
  <AbsoluteFill>
    <GrowthScene growth={growth} width={1200} height={900} />
  </AbsoluteFill>
);
