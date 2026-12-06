# Mind the Pot · vidéo produit verticale

Vidéo promo 9:16 (1080 × 1920, 30 i/s, 40 s) pour TikTok et Instagram Reels, faite en
[Remotion](https://www.remotion.dev) avec la méthode du skill
[video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft).

```bash
cd promo-video
npm install
npm run studio          # aperçu
npm run render          # out/mind-the-pot-reel.mp4
npm run render:nobgm    # out/mind-the-pot-reel-sans-musique.mp4
```

- `DESIGN.md` : brief, direction artistique, storyboard, son, licences.
- `src/timeline.ts` : grille de montage calée sur la musique (124 BPM).
- `src/scenes/` : un fichier par plan. `src/components/Plant.tsx` : les plantes dessinées en motion design.
- `src/sfx.ts` : table des bruitages.
- `public/screens/` : captures réelles de l'app (données fictives).

Version anglaise : [`promo-video-en/`](../promo-video-en).

Ce dossier est indépendant de l'app Expo : il a ses propres dépendances et il est exclu du
`tsconfig.json`, d'ESLint et de Metro à la racine.
