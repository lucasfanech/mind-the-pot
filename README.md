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
| Réglages | Heure de la notification du matin, rappel du soir facultatif, ajustement saisonnier (hémisphère nord ou sud), thème clair / sombre, couleur d'accent (5) et langue, plant-sitter, Mind the Pot+, données. |
| Plant-Sitter | Lien + code PIN, checklist jour par jour, sans compte côté gardien. |
| Mind the Pot+ | Paywall discret : tout le nécessaire reste gratuit. Abonnement Google Play (14 jours d'essai, puis 24 €/an) qui retire les pubs, restauration des achats, lien vers la gestion de l'abonnement. |

### Rythme adaptatif (`src/lib/care.ts`)

- **Encore humide** : report d'environ 30 % du rythme (1 à 7 j) et rythme allongé des deux tiers du report, plafonné à 3× le rythme de départ.
- **Arrosage** : le rythme apprend de l'intervalle réellement observé (moyenne glissante, 30 %), corrigé de la saison.
- **Saisons** : hiver ×1,3 (et engrais en pause), été ×0,85, désactivable. Les récoltes ne tombent que pendant leur saison ; un soin en pause reprend au premier jour de sa saison, sans s'afficher en retard.
- **Une notification groupée le matin**, à l'heure choisie, qui regroupe toutes les plantes, et un **rappel du soir facultatif** seulement s'il reste un soin à faire ce jour-là (`src/lib/notifications.ts`, reprogrammées sur 7 jours à chaque changement). Toucher la notification ouvre directement « Vérifie la terre ».

Les données restent sur le téléphone (AsyncStorage) ; aucun compte. Appels réseau : la recherche d'espèces dans Trefle (facultative), les pubs AdMob de la version gratuite et l'abonnement via Google Play.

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

## Publicités (AdMob)

La version gratuite affiche des pubs Google AdMob (`react-native-google-mobile-ads`) ; **Mind the Pot+ les retire toutes** (`plusActive` dans le store). Code : `src/ads/ads.ts` (consentement, SDK, interstitiel), `src/ads/pacing.ts` (rythme, testé), `src/components/AdBanner.tsx`.

| Format | Où | Règle |
|---|---|---|
| Bannière adaptative intégrée, signalée « Publicité » | Suivi (avant le journal), Guides (après le 1er groupe), liste du catalogue (après le 1er groupe, jamais pendant une recherche) | Jamais sur Aujourd'hui, Plantes, fiche plante, fiche espèce (bouton flottant), formulaires, calendrier, réglages, accueil, plant-sitter, paywall |
| Interstitiel **vidéo uniquement** | Après « C'est fait » d'un guide, en refermant une fiche du catalogue | 1 pause naturelle sur 3, 5 min d'écart, 3 par jour, rien les 3 premiers jours ni la 1re minute |

- Consentement RGPD (UMP) recueilli **après l'onboarding**, avant toute initialisation du SDK ; entrée « Confidentialité des publicités » dans les réglages quand Google l'exige.
- Public 13 ans et plus, non destiné aux enfants, contenu publicitaire plafonné à `PG`.
- Builds de dev : toujours les blocs de test (`TestIds`) ; réglages « Développement » pour simuler Mind the Pot+, forcer l'interstitiel de test ou effacer le consentement.
- Console AdMob : app « Mind the Pot » (`ca-app-pub-3147810181691109~8847332921`), blocs « Bannière dans le contenu » et « Interstitiel vidéo (pauses naturelles) », message RGPD « Mind the Pot – RGPD ».
- Politique de confidentialité : `docs/privacy-policy.md`, à publier sur Google Sites puis renseigner dans `src/lib/legal.ts`.

## Abonnement Mind the Pot+ (Google Play Billing)

Bibliothèque : [`expo-iap`](https://openiap.dev/docs/setup/expo) (module Expo, Google Play Billing en direct, sans compte tiers). Code : `src/billing/plus.ts` (choix de l'offre, droit, libellés ; testé), `src/billing/billing.ts` (connexion, achat, restauration, confirmation des achats), paywall `src/app/plus.tsx`.

| Play Console | Valeur |
|---|---|
| Produit d'abonnement | `mind_the_pot_plus` |
| Forfait de base | `annuel` : 1 an, 24 €, renouvellement automatique |
| Offre | `essai-14j` : essai gratuit de 14 jours, éligibilité « Acquisition de nouveaux clients » (jamais abonné) |

- **Droit à Plus** : `plusActive` vient de la liste des achats que Google Play renvoie (`getAvailablePurchases`), relue au démarrage, à chaque retour au premier plan, après un achat et sur « Restaurer mes achats ». Play n'y garde que les abonnements en vigueur (essai, période payée, délai de grâce) : un abonnement expiré, remboursé, révoqué ou suspendu disparaît, et les pubs reviennent au retour suivant dans l'app. Le dernier état connu est gardé (`plusEntitled`) pour qu'un abonné hors ligne ne voie pas de pub au démarrage.
- **Confirmation** : chaque achat est confirmé (`finishTransaction`) dès réception, ou au démarrage suivant s'il a été fait app fermée. Sans confirmation, Google rembourse au bout de 3 jours.
- **Paiement en attente** (espèces, virement) : rien n'est accordé ; Plus s'active à la validation.
- **Offre** : prix et essai lus dans Google Play à chaque ouverture du paywall (devise du compte). Un ancien abonné ne reçoit pas l'offre d'essai : le bouton devient « S'abonner · 24,00 € / an ».
- **Gérer / résilier** : « Gérer mon abonnement » (paywall) et la ligne « Mind the Pot+ actif » des réglages ouvrent la page d'abonnement de Google Play.
- **Dev** : « Simuler Mind the Pot+ » (réglages, builds de dev uniquement) est indépendant de Google Play (`plusSimulated`) et ignoré en production.
- **Limite** : pas de vérification serveur. L'état vient de Google Play Billing sur le téléphone, ce qui suffit pour retirer des pubs. Pour aller plus loin : vérifier le jeton d'achat avec la Google Play Developer API depuis le Worker `proxy/` (compte de service), et recevoir les notifications en temps réel (RTDN) pour révoquer sans attendre le retour dans l'app.

### Tester un achat

1. Play Console : l'app `com.mindthepot.app` doit exister, avec un AAB envoyé sur un canal de test (test interne suffit), puis le produit ci-dessus créé et **activé**.
2. Play Console › Paramètres › Test de licence : ajouter le compte Google de test (réponse « RESPOND_NORMALLY »). Les abonnements de test se renouvellent en accéléré (1 an = 30 min, essai = 3 min) et s'arrêtent après 6 renouvellements.
3. Émulateur avec Google Play (image `Google Play`), connecté au Play Store avec ce compte de test, et inscrit au canal de test via le lien d'activation.
4. `npm run android`, puis Réglages › Retirer les publicités › « Essayer 14 jours ». La carte de paiement de test (« Carte de test, toujours approuvée ») ne débite rien. Les pubs disparaissent ; « Restaurer mes achats » après réinstallation les retire aussi.

## Build de release (Google Play)

- Play Console : compte « Alpine Code Labs », app « Mind the Pot » (`com.mindthepot.app`). La page Abonnements reste verrouillée tant que le compte n'a pas de compte marchand Google Payments.
- Signature : `plugins/with-release-signing.js` signe la release avec la clé d'importation `~/.android-keys/mind-the-pot-upload.jks`. Le chemin et les mots de passe sont dans `~/.gradle/gradle.properties` (`MIND_THE_POT_UPLOAD_*`), jamais dans le dépôt : **sauvegarder les deux**. Play App Signing garde la vraie clé de l'app ; une clé d'importation perdue se réinitialise via le support Play.
- `release.config.json` : réglages du script de release (paquet, langues de la fiche, préfixe des propriétés, nom du certificat).
- R8 : `expo-build-properties` ajoute `-keep class * extends androidx.room.RoomDatabase { <init>(); }`. Sans cette règle, la release plante au lancement (WorkManager, embarqué par Google Mobile Ads). Les builds de dev n'utilisent pas R8 : toujours tester un APK release avant d'envoyer un AAB.
- Comme pour `npm run android`, la compilation se fait dans l'image APFS (`/Volumes/MindThePotBuild/app`, le SSD est en exFAT). Il faut copier le projet sans les fichiers `._*`, puis lancer `node <release.mjs> build`. L'AAB signé arrive dans `dist/releases/` (ignoré par git).
- Pour tester l'APK release sur un émulateur qui a déjà la build de dev, il faut la désinstaller (signatures différentes) ou utiliser un autre AVD.

## Langues

L'app est traduite en **français, anglais, espagnol, italien, allemand et portugais (Brésil)** : interface, notifications, 55 fiches du catalogue, 12 guides et jeu d'exemples. Par défaut elle suit la langue du téléphone (puis l'anglais si elle n'est pas prise en charge) ; Réglages › Apparence › Langue permet d'en forcer une.

- Textes dans `src/i18n/<langue>/`, un fichier par écran ou domaine. Le français (`src/i18n/fr/`) est la référence : son type `Dict` impose les mêmes clés partout. Les accords et pluriels sont des fonctions (`inDays(n)`).
- Usage : `const t = tr();` puis `t.today.title`. La racine fixe la langue pendant son rendu et remonte l'arbre quand elle change.
- Fiches et guides : textes de base en français dans `src/lib/species.ts` et `src/lib/guides.ts`, traductions dans `speciesData.ts` / `guidesData.ts` (repli sur le français).
- Les données saisies par l'utilisateur (noms, pièces) restent dans la langue où elles ont été écrites.
- `npm test` vérifie que chaque langue a toutes les clés, aucun texte vide et toutes les fiches.
- Tester une langue sans changer celle du téléphone : `adb shell cmd locale set-app-locales com.mindthepot.app --locales de-DE`.

La fiche Play Store et ses visuels par langue sont dans `store/` (voir `store/README.md`).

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
- **Saisons** : deux modèles seulement, hémisphère nord ou sud (déduit de la région du téléphone, réglable dans Réglages › Ajustement saisonnier). Au sud, les saisons et le calendrier du potager sont décalés de 6 mois ; pas de modèle propre aux climats tropicaux (saison sèche / saison des pluies).
