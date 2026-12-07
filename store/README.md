# Fiche Google Play de Mind the Pot

Tout ce qu'il faut pour remplir (et mettre à jour) la fiche Play Store, dans les 6 langues de l'app :
français (langue par défaut), anglais, espagnol, italien, allemand, portugais du Brésil.

| Fichier | Contenu |
| --- | --- |
| `listing.json` | Titre, description courte et description complète par langue (codes Play : `fr-FR`, `en-US`, `es-ES`, `it-IT`, `de-DE`, `pt-BR`), catégorie, contact, politique de confidentialité. |
| `capture.sh` | Captures brutes sur l'émulateur : 8 écrans × 6 langues, téléphone puis tablette, barre d'état propre. |
| `raw/<phone\|tablet>/<langue>/` | Captures brutes (JPEG). |
| `mockups.config.json` | Textes des visuels par langue (surtitre, titre sur deux lignes, pastille), choix des écrans, position des pastilles. |
| `render-mockups.mjs` | Rendu des visuels marketing dans le style de l'app (Chrome sans interface). |
| `play/<langue>/phone/`, `play/<langue>/tablet/` | Captures légendées prêtes à envoyer (1080x1920 et 1440x2560). |
| `play/<langue>/feature-graphic.jpg` | Image de présentation 1024x500. |
| `play/icon-512.png` | Icône 512 px (carré plein : Google l'arrondit lui-même). |

## Vérifier la fiche

```bash
node ~/.claude/plugins/cache/lucasfanech/google-play-launch-kit/1.1.0/skills/store-listing-i18n/scripts/check-listing.mjs store/listing.json
```

Limites Google Play : titre 30 caractères, description courte 80, description complète 4 000. Les chiffres cités
(55 fiches, 12 guides, 7 soins, 6 langues, 3 vidéos par jour au plus) doivent rester vrais : à revoir à chaque
changement du catalogue, des guides ou du rythme des pubs.

## Refaire les visuels

1. Activer le mode capture temporaire dans `RootLayout` (`src/app/_layout.tsx`), juste avant l'effet qui
   masque l'écran de démarrage, puis lancer Metro :

   ```tsx
   // CAPTURE-MODE-TEMP (store screenshots) — never commit.
   useEffect(() => {
     if (!__DEV__ || !hydrated) return;
     require('react-native').LogBox.ignoreAllLogs();
     const s = useStore.getState();
     s.resetAll();
     s.updateSettings({ language: 'system', accent: 'sarcelle', themeMode: 'light' });
     s.loadSamples();
     s.setPlusSimulated(true);
   }, [lang, hydrated]);
   ```

   Il recharge le jeu d'exemples dans chaque langue, simule Mind the Pot+ (pas de pubs de test) et masque
   LogBox. **Attention** : il efface les plantes enregistrées sur l'émulateur.
2. `bash store/capture.sh` (ou `bash store/capture.sh phone fr` pour une seule série). Le script passe
   l'émulateur en barre d'état de démo (9:41) et en navigation par gestes, puis remet les trois boutons
   (`NAV_AFTER=gestural` pour garder les gestes). La tablette attend deux fois plus longtemps entre deux
   écrans (`TABLET_SLOW=3` si des captures sont décalées d'un écran ou noires).
3. Relire les captures (une planche contact suffit), puis retirer le mode capture : il ne doit jamais être
   commité.
4. `node store/render-mockups.mjs` (ou avec un filtre : `phone-fr`, `tablet-de`, `feature-it`, `icon`).

Les textes des visuels se changent dans `mockups.config.json`, pas dans le script :

- `copy.<langue>.<écran>` : surtitre, titre sur deux lignes (la 2e en italique), pastille (`text`, `sub`).
- `screens[].chips[i]` : position de la pastille (`side`, `y` en pixels du visuel téléphone), avec une
  surcharge pour la tablette (`tablet: { side, y }`, `y` × 1,333 = pixels du visuel tablette).
- Quand la mise en page d'une langue décale l'écran (texte plus court ou plus long), la pastille de cette
  langue peut avoir sa propre position : `copy.<langue>.<écran>.chips[i].phone: { y }`.
- Placer les pastilles sur une zone vide de l'écran (illustration, marge, section peu importante), jamais à
  travers un nom ou un bouton.
- Écran qui centre peu de contenu (grandes bandes vides sur un écran haut, ex. `check`) :
  `screens[].compact.<appareil>` resserre ces bandes à parts égales, comme sur un appareil plus court.
  `height` = hauteur visée en px de capture (`"visible"` : juste ce que montre le cadre du téléphone),
  `frame: "center"` raccourcit aussi le cadre de la tablette et le centre sous le titre, `device` change la
  taille du cadre pour cet écran. Une pastille avec `gap: n` se centre sur la n-ième bande vide gardée,
  quelle que soit la langue.
- Ne refaire qu'un écran dans toutes les langues : `node store/render-mockups.mjs store/mockups.config.json all check`.
