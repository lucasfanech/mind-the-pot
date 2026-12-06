import React from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';
import { fontFaces } from './theme';

// Charge les polices de l'app avant le premier rendu (sinon la première frame retombe sur une police système).
const FILES: [string, string, string, string][] = [
  ['Fraunces', 'Fraunces_600SemiBold.ttf', '600', 'normal'],
  ['FrauncesItalic', 'Fraunces_600SemiBold_Italic.ttf', '600', 'normal'],
  ['Commissioner', 'Commissioner_400Regular.ttf', '400', 'normal'],
  ['Commissioner', 'Commissioner_500Medium.ttf', '500', 'normal'],
  ['Commissioner', 'Commissioner_600SemiBold.ttf', '600', 'normal'],
  ['Commissioner', 'Commissioner_700Bold.ttf', '700', 'normal'],
  ['RedHatMono', 'RedHatMono_500Medium.ttf', '500', 'normal'],
];

let started = false;
export const ensureFonts = () => {
  if (started || typeof document === 'undefined') return;
  started = true;
  const handle = delayRender('Chargement des polices');
  Promise.all(
    FILES.map(([family, file, weight, style]) => {
      const face = new FontFace(family, `url(${staticFile(`fonts/${file}`)})`, { weight, style });
      return face.load().then((f) => document.fonts.add(f));
    }),
  )
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
};

export const FontStyle: React.FC = () => <style>{fontFaces}</style>;
