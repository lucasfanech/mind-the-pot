# Mind the Pot

Compagnon d'entretien des plantes d'intérieur, calme et sans culpabilité. Application **Android** en React Native (Expo SDK 58, Expo Router), construite d'après les maquettes « Botanical Calm » (Fraunces / Commissioner / Red Hat Mono, sarcelle `#004642`, parchemin `#FBF9F5`, mode sombre).

## Fonctionnalités

| Écran | Ce qu'il fait |
| --- | --- |
| Onboarding (3 étapes) | Promesse, première plante ou exemples, activation de la notification du matin. Aucun compte. |
| Aujourd'hui | Carte focale « À vérifier maintenant », « En retard doux », « À venir cette semaine », action en un tap + toast **Annuler**, célébration quand tout est fait. |
| Vérifie la terre | « Sèche, j'arrose » / « Encore humide, reporter (+3 j) » : le rythme s'ajuste tout seul (10 j → 12 j), puis enchaîne sur la plante suivante. |
| Mes plantes | Groupées par pièce (repliables), recherche, filtres pièces/tags, vue compacte pour 150 plantes. |
| Fiche plante | 7 soins à intervalles indépendants (arrosage, engrais, brumisation, rotation, taille, rempotage, récolte), fiche de soin de l'espèce, guides liés, notes, journal photo, historique daté et horodaté (une entrée erronée se supprime et le rythme est recalculé). |
| Ajouter / Modifier | Autocomplétion du nom : fiches du catalogue hors ligne, puis toutes les espèces en ligne (Trefle, si configuré), avec rythmes de départ, pièce suggérée et saison de récolte. Pièce, emplacement, tags, rappels, dernier arrosage connu, consigne pour le gardien. |
| Catalogue | 55 fiches de soin (intérieur, succulentes, balcon, aromatiques, potager) : lumière, humidité, toxicité pour les animaux, difficulté, calendrier semis / récolte. Dès 3 lettres, recherche aussi dans Trefle. |
| Guides | 12 guides pas à pas (vérifier la terre, arroser, rempoter, bouturer, potager sur le balcon, vacances…), marqués comme lus. |
| Suivi | Soins des 30 derniers jours, arrosages évités, semaines d'affilée, soins par semaine, rythmes appris, journal filtrable avec date et heure. |
| Soin oublié | Saisie après coup d'un soin passé, avec l'heure si on la connaît, qui alimente le rythme. |
| Calendrier | Vue mois et semaine, pastilles d'état (à faire, retard, reporté, fait) avec légende et libellés. |
| Réglages | Heure de la notification du matin, rappel du soir facultatif, ajustement saisonnier, thème clair / sombre et couleur d'accent (5), plant-sitter, Mind the Pot+, données. |
| Plant-Sitter | Lien + code PIN, checklist jour par jour, sans compte côté gardien. |
| Mind the Pot+ | Paywall discret : tout le nécessaire reste gratuit. |

### Rythme adaptatif (`src/lib/care.ts`)

- **Encore humide** : report d'environ 30 % du rythme (1 à 7 j) et rythme allongé des deux tiers du report, plafonné à 3× le rythme de départ.
- **Arrosage** : le rythme apprend de l'intervalle réellement observé (moyenne glissante, 30 %), corrigé de la saison.
- **Saisons** : hiver ×1,3 (et engrais en pause), été ×0,85, désactivable. Les récoltes ne tombent que pendant leur saison ; un soin en pause reprend au premier jour de sa saison, sans s'afficher en retard.
- **Une notification groupée le matin**, à l'heure choisie, qui regroupe toutes les plantes, et un **rappel du soir facultatif** seulement s'il reste un soin à faire ce jour-là (`src/lib/notifications.ts`, reprogrammées sur 7 jours à chaque changement). Toucher la notification ouvre directement « Vérifie la terre ».

Les données restent sur le téléphone (AsyncStorage) ; aucun compte. Seul appel réseau, facultatif : la recherche d'espèces dans Trefle.

## Recherche en ligne (Trefle)

[Trefle](https://trefle.io) recense environ 400 000 espèces (noms français, famille, exposition, comestibilité, mois de récolte). `src/lib/trefle.ts` transforme chaque espèce trouvée en fiche de soin :

- même espèce que le catalogue : la fiche du catalogue ;
- même genre botanique (ex. *Monstera adansonii*) : les rythmes de la fiche sœur, avec le nom et la toxicité de Trefle ;
- sinon : rythmes types d'une catégorie devinée (cactus et succulentes par la famille, légumes, flore européenne → balcon), saison de récolte tirée des mois de fruits.

L'autocomplétion attend une pause de 350 ms dans la frappe, annule la requête précédente et garde les résultats en mémoire (limite Trefle : 60 requêtes par minute). Les fiches Trefle des plantes enregistrées sont gardées dans le stockage local : elles restent disponibles hors ligne.

**Activer** : créer un compte sur trefle.io, copier `.env.example` en `.env.local` et remplir une variable, puis relancer `npm start`.

- `EXPO_PUBLIC_TREFLE_TOKEN` : appel direct, **pour le développement seulement**. Les variables `EXPO_PUBLIC_` sont écrites en clair dans l'APK, et Trefle demande de ne jamais livrer le jeton de compte dans une app mobile.
- `EXPO_PUBLIC_PLANTS_API_URL` : **pour la production**, l'adresse du proxy `proxy/` (ci-dessous). Le jeton reste côté serveur. Si les deux variables sont définies, c'est le proxy qui est utilisé.

Sans variable, la section « Toutes les espèces » n'apparaît pas et l'app reste entièrement hors ligne. Les données Trefle sont sous licence CC BY 4.0 : la mention de source est affichée sous les résultats et sur les fiches.


### Proxy Trefle (Cloudflare Worker, dossier `proxy/`)

`proxy/src/index.js` reçoit uniquement `GET /plants/search` et vérifie les paramètres : `q` de 2 à 80 caractères, `lang`, `per_page` plafonné à 20, champs autorisés. Il ajoute le jeton (secret `TREFLE_TOKEN`), relaie la requête à Trefle et ne transmet ni l'IP ni les en-têtes de l'appareil. Il limite à 30 recherches par minute et par appareil, pour protéger le quota si son adresse circule. Le cache d'un jour ne s'active que sur un domaine personnalisé, pas sur `*.workers.dev`. Le compte Cloudflare gratuit suffit.

```bash
cd proxy
```

```bash
npx wrangler@latest login
```

```bash
npx wrangler@latest deploy
```

```bash
npx wrangler@latest secret put TREFLE_TOKEN
```

`deploy` affiche l'adresse du Worker (`https://mind-the-pot-trefle.<sous-domaine>.workers.dev`). Mets-la dans `EXPO_PUBLIC_PLANTS_API_URL` (`.env.local` en local, ou variables d'environnement EAS pour les builds), puis retire `EXPO_PUBLIC_TREFLE_TOKEN`. Tests du proxy, sans compte ni réseau : `npm test` dans `proxy/`. En local avec Wrangler : copier `.dev.vars.example` en `.dev.vars`, puis `npm run dev`.

> **Quota partagé** : Trefle compte 60 requêtes par minute par jeton et par adresse IP. Derrière le proxy, tous les utilisateurs passent par les IP de Cloudflare et partagent donc ce quota. Le cache (avec un domaine personnalisé) et l'attente avant chaque requête le ménagent ; au-delà de quelques centaines d'utilisateurs actifs, demande une limite plus haute à Trefle (https://trefle.io/about#pricing).

## Lancer en développement (émulateur Android)

Prérequis : Android Studio (SDK + émulateur lancé). Le script utilise le JDK d'Android Studio.

```bash
npm install
```

```bash
npm run android
```

```bash
npm start
```

`npm run android` compile la dev build, l'installe et l'ouvre sur l'émulateur. Ensuite, `npm start` suffit pour les changements JavaScript (sans `CI=1`, qui coupe le rechargement automatique). Ne relancer `npm run android` qu'après un changement natif (`app.json`, nouveau module).

> **Pourquoi un script** : le projet est sur un SSD exFAT, où macOS ajoute un fichier `._*` à côté de chaque fichier écrit ; Gradle échoue alors (`react-native-screens … ._anim is not a directory`). `scripts/android-build.sh` copie le projet (sans ces fichiers) dans une image disque APFS rangée sur le SSD, `mind-the-pot-build.sparsebundle`, montée en `/Volumes/MindThePotBuild`, et compile là. Le code reste sur le SSD ; Metro, ESLint et TypeScript ignorent les `._*`.

## Vérifications

```bash
npm test
```

```bash
npm run typecheck
```

## Limites connues

- **Plant-sitter** : le lien ouvre la checklist dans l'app (lien `mindthepot://gardien?...`). Pour un gardien sans l'app, il faut héberger une page web et définir `EXPO_PUBLIC_SITTER_URL` ; les coches du gardien ne remontent pas chez le propriétaire (pas de serveur).
- **Widgets d'écran d'accueil**, **foyer partagé** et fonctions Mind the Pot+ (identification photo, diagnostic, luxmètre) : non implémentés (code natif ou serveur nécessaires).
- Ajustement saisonnier calé sur l'hémisphère nord.
