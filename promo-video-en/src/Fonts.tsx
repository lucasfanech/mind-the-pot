import { useEffect, useState } from 'react';
import { continueRender, delayRender, staticFile } from 'remotion';

// Charge les polices de l'app avant la première image (sinon elle retombe sur une police système).
const FILES: [string, string, string, string][] = [
  ['Fraunces', 'Fraunces_600SemiBold.ttf', '600', 'normal'],
  ['FrauncesItalic', 'Fraunces_600SemiBold_Italic.ttf', '600', 'normal'],
  ['Commissioner', 'Commissioner_400Regular.ttf', '400', 'normal'],
  ['Commissioner', 'Commissioner_500Medium.ttf', '500', 'normal'],
  ['Commissioner', 'Commissioner_600SemiBold.ttf', '600', 'normal'],
  ['Commissioner', 'Commissioner_700Bold.ttf', '700', 'normal'],
  ['RedHatMono', 'RedHatMono_500Medium.ttf', '500', 'normal'],
];

let ready: Promise<void> | null = null;
const loadFonts = () =>
  (ready ??= Promise.all(
    FILES.map(([family, file, weight, style]) =>
      new FontFace(family, `url(${staticFile(`fonts/${file}`)})`, { weight, style }).load().then((f) => {
        document.fonts.add(f);
      }),
    ),
  ).then(() => undefined));

/**
 * À appeler dans chaque composition. Le delayRender() est pris pendant le rendu du composant, pas au chargement
 * du module : pris trop tôt, le moteur de rendu réinitialise sa liste de verrous et le délai n'est jamais annulé.
 */
export const useFonts = () => {
  const [handle] = useState(() => delayRender('Chargement des polices'));
  useEffect(() => {
    loadFonts()
      .catch((e) => console.error(e))
      .finally(() => continueRender(handle));
  }, [handle]);
};
