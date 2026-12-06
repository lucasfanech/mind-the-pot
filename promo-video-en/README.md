# Mind the Pot · vidéo produit verticale (version anglaise)

Version anglaise de [`promo-video/`](../promo-video) : même montage, même musique et mêmes bruitages
(9:16, 1080 × 1920, 30 i/s, 40 s, TikTok et Instagram Reels), textes en anglais et captures de l'app
en anglais. Le storyboard, la direction artistique, le son et les licences sont décrits dans
[`promo-video/DESIGN.md`](../promo-video/DESIGN.md).

```bash
cd promo-video-en
npm install
npm run studio          # aperçu
npm run render          # out/mind-the-pot-reel-en.mp4
npm run render:nobgm    # out/mind-the-pot-reel-en-no-music.mp4
```

## Captures

`public/screens/` : vraies captures de l'app en anglais (copie web de l'app, langue `en`, jeu
d'exemples « Explore with examples » + 33 plantes inventées pour la liste de 42, prénom « Emma »).
Mind the Pot+ est simulé pendant la capture : aucune bannière pub, donc aucun espace vide.
La vignette « Mar 2026 » du journal photo est 54 px plus haut qu'en français : `Journal.tsx`
utilise `THUMB.y = 1118` et `SCROLL = 806` pour garder exactement le même cadrage.

## Textes

| Plan | Français | Anglais |
|---|---|---|
| Accroche | Ta plante a *soif* depuis N jours. · Et elle ne peut pas te le dire. | Your plant’s been *thirsty* for N days. · And it can’t tell you. |
| Marque | L’app qui s’en souvient pour toi. | The app that remembers for you. |
| Aujourd’hui | Un seul rappel, *chaque matin.* · 1 notif pour toutes · Fait en un tap | One reminder, *every morning.* · One alert for all · Done in one tap |
| Notification | Bonjour ! 3 plantes t’attendent · Vérifie la terre de ta Monstera Deliciosa et de 2 autres plantes. | Hi! 3 plants are waiting for you · Check the soil of your Monstera Deliciosa and 2 other plants. (textes de l’app) |
| Vérifie la terre | Terre encore *humide ?* · Sèche, j’arrose / Encore humide · +4 j · 13 j → 17 j · Le rythme s’adapte tout seul. | Soil still *moist?* · Dry, I’ll water / Still moist · +4 days · 13 days → 17 days · The rhythm adjusts on its own. |
| Noms | N’oublie plus [ta Monstera…] *aucune plante.* | Never forget [your Monstera…] *a single plant.* |
| Champ | 150 plantes · Chacune à *son rythme.* | 150 plants · Each at *its own pace.* |
| Liste | 42 plantes, *rangées par pièce.* | 42 plants, *sorted by room.* |
| Journal | Suis l’évolution de tes plantes *en photos.* · Regarde-la *grandir.* | Track your plants’ growth *in photos.* · Watch it *grow.* |
| Fonctionnalités | Chaque soin, son rythme · Un calendrier clair · Un suivi de santé · 55 fiches & 12 guides · Mode Plant-Sitter · Détection du type de plante | A rhythm for every care · A clear calendar · Health tracking · 55 care sheets & 12 guides · Plant sitter mode · Plant type detection |
| Fin | Tes plantes n’auront plus jamais *soif.* · Télécharge l’app | Your plants will never go *thirsty* again. · Download the app |

Ce dossier est indépendant de l'app Expo : il a ses propres dépendances et il est exclu du
`tsconfig.json`, d'ESLint et de Metro à la racine.
