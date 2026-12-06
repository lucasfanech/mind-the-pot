import React from 'react';
import { Composition } from 'remotion';
import { PlantLab } from './PlantLab';
import { GrowthPhoto } from './GrowthPhoto';
import { Main } from './Main';
import { TOTAL } from './timeline';
import { ensureFonts } from './Fonts';

ensureFonts();

export const Root: React.FC = () => (
  <>
    <Composition id="MindThePotReel" component={Main} durationInFrames={TOTAL} fps={30} width={1080} height={1920} defaultProps={{ bgm: true }} />
    <Composition id="PlantLab" component={PlantLab} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="GrowthPhoto" component={GrowthPhoto} durationInFrames={1} fps={30} width={1200} height={900} defaultProps={{ growth: 0.3 }} />
  </>
);
