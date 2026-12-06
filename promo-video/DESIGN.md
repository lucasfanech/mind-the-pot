# Mind the Pot — vidéo produit verticale (TikTok / Reels)

Spec de création selon le pipeline **video-shotcraft** (mode *création libre autonome* :
le brief de l'utilisateur fixe les contraintes, l'agent décide du reste et le consigne ici).

## 0. Brief produit

| | |
|---|---|
| Produit | Mind the Pot — compagnon d'entretien des plantes d'intérieur, Android, sans compte, données locales |
| Promesse | « Une app pour te souvenir d'entretenir tes plantes » : un rappel calme par jour, un rythme qui s'adapte |
| Public | utilisateurs TikTok / Instagram qui ont (ou ont tué) des plantes, 18–40 ans, francophones |
| Format | vertical 1080×1920, 30 fps, ~51 s, français, texte à l'écran (pas de voix off) |
| Exigences de l'utilisateur | reprendre la DA de l'app ; présenter chaque fonctionnalité ; plantes dessinées en motion design ; **insister sur la prise en charge de X plantes** ; **journal photo : suivre la vie de la plante, une photo à chaque fois** ; s'inspirer du reel de référence |
| Données | fictives : jeu d'exemples de l'app (« Explorer avec des exemples ») + 33 plantes inventées pour la liste de 42 ; prénom « Léa » ; photos du journal = illustrations générées |
| Audio | BGM `bgm-tech-house.mp3` du skill (Mixkit, libre de droits) + SFX Freesound CC0 ; livré avec et sans musique |

### Table besoin → décision

| Besoin | Décision |
|---|---|
| Reprendre la DA | Polices de l'app (Fraunces 600 / Commissioner / Red Hat Mono), palette `colors.ts` (sarcelle `#004642`, parchemin `#FBF9F5`, corail `#C75B4B`, états), plantes plates et pot terre cuite de `PlantAvatar` / onboarding, icône (anneau + feuille) |
| Chaque fonctionnalité | Notification du matin + Aujourd'hui, Vérifie la terre (rythme adaptatif), Mes plantes (pièces, recherche), fiche plante + journal photo, 7 soins, calendrier, suivi, catalogue 55 fiches, guides, plant-sitter, mode sombre, gratuit / sans compte |
| X plantes | 3 temps forts : phrase à emplacement « N'oublie plus [ta Monstera / ton Pilea / …] → aucune plante. », champ de 150 plantes qui poussent en vague avec compteur 1 → 150, liste réelle de 42 plantes en 7 pièces |
| Journal photo | La vraie fiche plante (photos injectées) zoome dans une photo, qui devient la première d'une frise temporelle : la même Monstera grandit de mars à aujourd'hui |
| Motion design de plantes | Bibliothèque `Plant.tsx` : 7 espèces paramétriques (pousse, déploiement des feuilles avec dépassement, ondulation, flétrissement) |
| Inspiration reel | Accroche typographique forte, appareil en mouvement 3D fluide, enchaînement d'UI, sound design (voir §1.3) |

## 1. Direction visuelle

### 1.1 Tokens (repris de l'app)

- Fonds : parchemin `#FBF9F5`, surfaces `#F5F3EF` / `#EFEEEA`, variante `#DBE4E3`, sombre `#131412`, icône `#22231E`.
- Encre `#1B1C1A`, secondaire `#3F4947`. Primaire sarcelle `#004642`, conteneur `#1B5E5A`, inverse `#93D2CC`.
- Accent corail `#C75B4B` (mot clé, fleur du cactus), états : fait `#235D3A`, retard `#9B3B2E`, reporté `#3E5663`.
- Feuillages : `#004642 #1B5E5A #235D3A #3F5F34 #56774A #2F6B57`, flétri `#A08A52`. Pot `#C9785F` / rebord `#B5654D`.
- Titres Fraunces 600 (96–150 px), mot fort en Fraunces italique ; texte Commissioner 500–600 (≥ 40 px) ; chiffres Red Hat Mono.
- Zones sûres TikTok / Reels : textes à lire entre y 250 et y 1500, marges latérales ≥ 80 px (colonne de boutons à droite).

### 1.2 Tokens de mouvement

Préréglage « calme bienveillant » croisé avec « amical » (la marque est calme, le format reel demande de l'énergie) :
entrées `bezier(0.25,0.46,0.45,0.94)` ~26 f, atterrissages avec dépassement `bezier(0.34,1.32,0.5,1)` (y1 > 1),
ressorts d'apparition damping 13 / stiffness 190, jamais de tremblement de caméra (Q3). Trois mots : **posé, vivant, organique**.
Les coupes tombent sur la grille du morceau (124 BPM, 1 temps = 14,516 f) ; trois impacts plein cadre seulement (R4) :
le drop (logo), le compteur 150, le tampon final du logo.

### 1.3 Référence (reel @shavkat.visuals, « Nexus AI »)

La vidéo n'a pas pu être téléchargée (accès refusé) ; la légende décrit le style. Décomposition retenue :

| Procédé | Dans la référence | Adaptation |
|---|---|---|
| Accroche agressive | typo cinétique dès la 1re seconde | « Ta plante a soif. » mot à mot en très grand, plante qui fane en direct |
| Typographie cinétique | mots qui claquent, rythme serré | flou → net par mot (blur-slide), mot clé en italique corail, phrase à emplacement |
| Appareil 3D fluide | téléphone qui tourne et glisse | téléphone Android en CSS 3D (épaisseur, reflets), poses par scène |
| Flux d'UI | écrans qui s'enchaînent | vrais écrans capturés, défilement, zoom dans une photo, sélecteur de fonctionnalités |
| SFX sur mesure | whoosh / impacts sur les coupes | whoosh, goutte, pop, impact au drop, riser + impact + scintillement en fin |
| Durée ~18 s | — | non retenu : ~51 s pour présenter chaque fonctionnalité demandée |

Styleframe : sauté. La DA est imposée par l'app (tokens ci-dessus) et validée sur des images fixes de la
bibliothèque de plantes (`out/qa/plantlab*.png`) et des captures réelles avant le montage.

## 2. Fonctionnalité → plan (cartes video-shotcraft)

| Fonctionnalité | Carte / variante | Démo de référence lue |
|---|---|---|
| Accroche | `blur-slide` (mots) + plante qui fane (sur mesure) | — |
| Marque | `brand-ink-open` (tracé de l'anneau au lieu de la mire, lettres pressées, sous-titre machine à écrire, tenue 1 s) | `demos/typography/brand-ink-open` (carte) |
| Notification + Aujourd'hui | `radial-ripple-phone-chips` | `demos/effects/radial-ripple-phone-chips/RadialRipplePhoneChips.tsx` |
| Vérifie la terre / rythme | `segmented-thumb-hero` + compteur odomètre | carte `segmented-thumb-hero` |
| X plantes (noms) | `pill-slot-cycle` | `demos/typography/pill-slot-cycle/PillSlotCycle.tsx` |
| X plantes (150) | `radial-wave` (points remplacés par des plantes) + `list-stack-press` (odomètre continu) | cartes + `ListStackPress.tsx` |
| Mes plantes | `scroll-brake-moves` (défilement rapide puis freinage) sur le téléphone | carte |
| Journal photo | `timeline-travel` | `demos/data/timeline-travel/TimelineTravel.tsx` |
| Autres fonctionnalités | `picker-carousel-feature-cycle` | carte |
| Fin | `outro-group-photo-launch` | carte |

## 3. Storyboard (grille 124 BPM, temps n → frame round(n × 14,516))

| # | Temps | Frames | Plan | Mouvement clé | Texte à l'écran |
|---|---|---|---|---|---|
| 1 | 0–8 | 0–116 | Accroche | Monstera géante qui fane, mots qui claquent, goutte qui tombe sur le temps 8 | « Ta plante a soif. » / « Et elle ne peut pas te le dire. » |
| 2 | 8–16 | 116–232 | Marque | Drop : la plante reprend vie, l'anneau du logo se trace, lettres pressées, tenue 1 s | « Mind the Pot » / « Le compagnon calme de tes plantes » |
| 3 | 16–28 | 232–406 | Notif + Aujourd'hui | Ondes concentriques, le téléphone monte en 3D, la vraie notification groupée tombe dessus, puces de part et d'autre | « Un seul rappel, *chaque matin.* » |
| 4 | 28–38 | 406–552 | Vérifie la terre | Commande segmentée géante, tap sur « Encore humide », +4 j, rythme 13 j → 17 j | « Terre encore humide ? » / « Le rythme s'adapte tout seul. » |
| 5 | 38–50 | 552–726 | X plantes (noms) | Phrase fixe, pilules qui roulent avec une plante dessinée par espèce | « N'oublie plus [ta Monstera…] » → « aucune plante. » |
| 6 | 50–58 | 726–842 | X plantes (150) | Vague de 150 plantes qui poussent depuis le centre, odomètre 1 → 150 | « 150 plantes » / « Chacune à *son rythme.* » |
| 7 | 58–64 | 842–929 | Mes plantes | Téléphone incliné, liste réelle de 42 plantes qui défile et freine | « 42 plantes, *rangées par pièce.* » |
| 8 | 64–80 | 929–1161 | Journal photo | Vraie fiche → zoom dans la photo de mars → raccord exact sur la 1re carte de la frise → mars à aujourd'hui, freinage + poussée | « Une photo à chaque fois. » / « *Regarde-la grandir.* » |
| 9 | 80–95 | 1161–1379 | Tout le reste | Sélecteur vertical aimanté, un arrêt tous les 2 temps, écran du téléphone synchronisé | Chaque soin son rythme, calendrier, suivi, 55 fiches, 12 guides, plant-sitter, mode sombre |
| 10 | 95–107 | 1379–1553 | Fin | Les éléments de chaque plan volent autour du logo, tampon sur le temps 97, tenue ≥ 1 s, appel à l'action | « Mind the Pot » / « Plantes illimitées · Gratuit · Sans compte » / « Télécharge l'app · lien en bio » |

Écarts assumés aux règles du skill : pas de styleframe HTML (DA imposée, voir §1.3) ; durée > 18 s de la
référence ; pas d'atelier (workbench) ouvert car la session tourne dans un conteneur distant sans navigateur partagé.

## 4. Son

- **Musique** : `bgm-tech-house.mp3` (Mixkit, fournie par le skill), 124 BPM. La vidéo démarre au temps 23 du
  morceau (`BGM_OFFSET_S` ≈ 11,65 s) pour que le drop (temps 31) tombe sur la goutte, frame 116. Fondu d'entrée
  6 f, fondu de sortie sur les 50 dernières frames.
- **Bruitages** : 13 sons CC0 de Freesound dans `public/audio/sfx/` (`audio-manifest.json` = source, auteur,
  licence, SHA-256, mesures ; `FREESOUND-CREDITS.md` = crédits). La goutte et le scintillement ont été remontés
  (+20 dB / +10 dB), modifications notées dans le manifeste.
- **Table unique** : `src/sfx.ts`. Chaque son est épinglé sur la *crête* voulue, relative au plan
  (`SHOTS.x.from + n`), en retranchant la crête interne du fichier (lue dans le manifeste) et le retard de la piste
  audio du MP4 (`OUTPUT_AUDIO_OFFSET_F` = 1,28 f : priming AAC, mesuré par corrélation croisée sur 7 sons). La musique
  est avancée du même retard, et sa phase est celle de l'attaque du kick (0,519 s, mesurée sur 48 temps) : le drop
  tombe sur la frame 116.
- **Grammaire** : vrais bruitages pour les vrais gestes (goutte, éclaboussure, interrupteur pour le tap, touche
  de machine à écrire, obturateur d'appareil photo pour chaque photo du journal, feuillage pour la vague de
  plantes), souffles pour les mouvements de caméra, et une seule phrase *montée → impact → scintillement* au
  tampon du logo. Les rafales (pilules, sélecteur) alternent deux échantillons avec un volume dégressif.

## 5. Fabrication

```bash
cd promo-video
npm install
npm run studio          # aperçu interactif
npm run render          # out/mind-the-pot-reel.mp4 (musique + bruitages)
npm run render:nobgm    # out/mind-the-pot-reel-sans-musique.mp4 (bruitages seuls, pour ajouter un son tendance)
node scripts/stills.mjs qa 120 600 1500   # images de contrôle dans out/qa/
```

- Format 1080 × 1920, 30 i/s, 1 553 frames (51,8 s). Les textes restent entre y = 250 et y = 1500 (zones sûres
  TikTok / Reels), marges latérales ≥ 60 px.
- `public/screens/` : vraies captures de l'app (rendu web d'une copie locale, données fictives : 42 plantes,
  journal de 6 photos injecté). La barre d'état est dessinée au-dessus d'une bande pleine, le contenu de la capture
  commence dessous. La notification est redessinée en vectoriel avec le texte exact que l'app programme
  (`src/lib/notifications.ts`). Règle : aucune zone vide de l'app n'apparaît à l'écran (emplacements de bannières pub,
  bas de page sans contenu). Chaque capture est cadrée ou défilée sur du contenu ; le calendrier est montré en vue
  semaine (semaine suivante, foyer de 42 plantes) parce que la vue mois laisse un tiers d'écran vide. `public/photos/` : les photos du journal sont des rendus de la Monstera dessinée
  (`GrowthPhoto`), pour que la plante de l'app et celle de la vidéo soient la même.
- Le projet est isolé de l'app : exclu du `tsconfig.json`, d'ESLint et de Metro à la racine.

## 6. Licences

- Polices Fraunces, Commissioner, Red Hat Mono : SIL Open Font License (fichiers `public/fonts/OFL-*.txt`).
- Musique : piste « Tech House » fournie par le skill, issue de Mixkit (Mixkit Stock Music Free License, usage
  commercial sans attribution). Le skill n'a pas pu retrouver le titre exact : à vérifier avant une campagne
  payante, ou utiliser la version sans musique avec un son de la bibliothèque TikTok / Instagram.
- Bruitages : Freesound, CC0 (voir `public/audio/sfx/FREESOUND-CREDITS.md`).
- Méthode et cartes de plans : skill [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft)
  (Apache-2.0). Le code de ce dossier est écrit pour ce projet ; aucun fichier du skill n'est copié hormis la musique.
