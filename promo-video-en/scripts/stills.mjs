// QA : rend plusieurs images fixes en un seul bundle. Usage : node scripts/stills.mjs <prefixe> <frame> [frame...]
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';

const [prefix, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const composition = await selectComposition({ serveUrl, id: 'MindThePotReel', inputProps: { bgm: true } });
for (const fr of frames) {
  const out = `out/qa/${prefix}-${String(fr).padStart(4, '0')}.png`;
  await renderStill({ composition, serveUrl, output: out, frame: Number(fr), inputProps: { bgm: true }, chromiumOptions: { gl: 'angle' } });
  console.log(out);
}
