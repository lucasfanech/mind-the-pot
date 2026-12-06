// Catalogue des fiches : liste, fiche espèce, repères, recherche en ligne (Trefle), liens vers les guides.
export default {
  // Liste (src/app/catalogue/index.tsx)
  title: 'Catalogue',
  intro: (count: number) =>
    `${count} fiches de soin : lumière, arrosage, toxicité pour les animaux, et le calendrier du potager. Tout fonctionne hors ligne.`,
  /** Ajouté après `intro` quand la recherche en ligne est active. */
  introOnline: 'Dès 3 lettres, la recherche couvre aussi 400 000 espèces en ligne.',
  searchPlaceholder: 'Monstera, basilic, tomate…',
  searchLabel: 'Rechercher dans le catalogue',
  allCategories: 'Toutes',
  /** Aucun résultat, recherche en ligne désactivée. */
  noResultOffline: (query: string) =>
    `Aucune fiche pour « ${query} ». Tu peux quand même ajouter ta plante avec son nom et choisir ses rythmes.`,
  noResult: (query: string) => `Aucune fiche du catalogue pour « ${query} ».`,
  allSpecies: 'Toutes les espèces',
  /** Espèce déjà présente dans les plantes de l'utilisateur. */
  owned: 'Chez toi',

  // Fiche (src/app/catalogue/[id].tsx)
  notFound: "Cette fiche n'existe pas.",
  backToCatalogue: 'Retour au catalogue',
  inYourPlants: 'Dans tes plantes',
  /** `interval` est déjà formaté (« 7 j », « 3 mois »). */
  waterStart: (interval: string) => `Point de départ : tous les ${interval}, ajusté ensuite à ce que tu observes.`,
  calendar: 'Calendrier',
  startingRhythms: 'Rythmes de départ',
  trefleSource:
    'Fiche estimée à partir des données botaniques de Trefle (trefle.io, licence CC BY 4.0) et des fiches du catalogue. Photo : source indiquée sur Trefle.',
  addAnother: 'En ajouter une autre',
  addToPlants: 'Ajouter à mes plantes',

  // Repères et frise des saisons (src/components/SpeciesInfo.tsx)
  facts: {
    light: 'Lumière',
    humidity: 'Humidité',
    pets: 'Animaux',
    care: 'Entretien',
  },
  pet: {
    unknown: 'Non renseigné',
    safe: 'Sans danger',
    toxic: 'Toxique',
  },
  /** `label` : « Toxique pour chats et chiens »… */
  petNote: (label: string) =>
    `${label} · indication générale : en cas de doute ou d'ingestion, demande conseil à ton vétérinaire.`,
  sow: 'Semis / plantation',
  bloom: 'Floraison',
  harvest: 'Récolte',
  /** Initiales des 12 mois, janvier d'abord. */
  monthLetters: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],

  // Recherche en ligne (src/components/OnlineSpecies.tsx)
  errors: {
    offline: 'Pas de connexion : seules les fiches du catalogue sont disponibles.',
    quota: "Beaucoup de recherches d'un coup. Réessaie dans une minute.",
    auth: 'La recherche en ligne est mal configurée (jeton Trefle refusé).',
    server: 'La base Trefle ne répond pas pour le moment.',
  },
  searching: 'Recherche parmi 400 000 espèces…',
  noOtherSpecies: (query: string) => `Aucune autre espèce trouvée pour « ${query} ».`,
  /** Mention de source exigée par la licence CC BY 4.0. */
  trefleCredit: 'Données botaniques : Trefle (trefle.io), licence CC BY 4.0',
  fullSheet: 'Fiche complète',

  // Liens vers les guides (src/components/GuideLinks.tsx)
  guidesTitle: 'Guides pas à pas',
  guideMeta: (steps: number, minutes: number) => `${steps} étape${steps > 1 ? 's' : ''} · ${minutes} min`,
};
