// Montage complet : chaque plan dans sa Sequence, calée sur la grille du morceau (timeline.ts).
import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile } from 'remotion';
import { SHOTS, TOTAL, BGM_OFFSET_S, speedOf } from './timeline';
import { SceneSpeed } from './lib/time';
import { SFX, OUTPUT_AUDIO_OFFSET_F } from './sfx';
import { Opening } from './scenes/Opening';
import { Today } from './scenes/Today';
import { Verify } from './scenes/Verify';
import { Names } from './scenes/Names';
import { Field } from './scenes/Field';
import { List } from './scenes/List';
import { Journal } from './scenes/Journal';
import { Picker } from './scenes/Picker';
import { Outro } from './scenes/Outro';
import { C } from './theme';
import { useFonts } from './Fonts';

export type MainProps = { bgm: boolean };

const SCENES: [keyof typeof SHOTS, React.FC][] = [
  ['opening', Opening],
  ['today', Today],
  ['verify', Verify],
  ['names', Names],
  ['field', Field],
  ['list', List],
  ['journal', Journal],
  ['picker', Picker],
  ['outro', Outro],
];

export const Main: React.FC<MainProps> = ({ bgm }) => {
  useFonts();
  return (
  <AbsoluteFill style={{ background: C.background }}>
    {SCENES.map(([name, Comp]) => (
      <Sequence key={name} from={SHOTS[name].from} durationInFrames={SHOTS[name].dur} name={name}>
        <SceneSpeed speed={speedOf(name)}>
          <Comp />
        </SceneSpeed>
      </Sequence>
    ))}
    {bgm && (
      <Audio
        src={staticFile('audio/bgm-tech-house.mp3')}
        // + retard de sortie : la piste du MP4 arrive 1,28 f en retard, on avance la musique d'autant (drop sur la frame 116).
        trimBefore={Math.round(BGM_OFFSET_S * 30 + OUTPUT_AUDIO_OFFSET_F)}
        volume={(f) => interpolate(f, [0, 6, TOTAL - 50, TOTAL - 4], [0, 0.56, 0.56, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
      />
    )}
    {SFX.map((s, i) => (
      <Sequence key={i} from={Math.max(0, s.from)} durationInFrames={s.dur ?? 60} name={`sfx ${s.note}`}>
        <Audio src={staticFile(`audio/sfx/${s.src}`)} volume={s.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
  );
};
