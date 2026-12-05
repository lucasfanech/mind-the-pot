// Écrans « Mes plantes » (src/app/(tabs)/plantes.tsx), fiche plante (src/app/plante/[id].tsx),
// ajout / modification (src/app/plante/edit.tsx) et choix d'une photo (src/lib/photos.ts).
export default {
  /** Bouton qui annule une suppression. */
  keep: 'Garder',
  editPlant: 'Modifier la plante',
  list: {
    title: 'Mes plantes',
    /** « 9 plantes · 5 pièces » */
    summary: (plants: number, rooms: number) => `${plants} plante${plants > 1 ? 's' : ''} · ${rooms} pièce${rooms > 1 ? 's' : ''}`,
    add: 'Ajouter une plante',
    catalogue: 'Catalogue',
    catalogueCount: (n: number) => `${n} fiches de soin`,
    guides: 'Guides',
    guidesCount: (n: number) => `${n} pas à pas`,
    searchPlaceholder: (n: number) => `Rechercher parmi ${n} plantes ou tags…`,
    searchLabel: 'Rechercher une plante',
    /** Filtre « toutes les plantes », avec leur nombre. */
    filterAll: (n: number) => `Toutes (${n})`,
    viewComfortable: 'Vue confortable',
    viewCompact: 'Vue compacte',
    noMatch: (query: string) => `Aucune plante ne correspond à « ${query} ».`,
    /** Nombre de plantes d'une pièce. */
    roomCount: (n: number) => `${n} plante${n > 1 ? 's' : ''}`,
    /** Rythme d'arrosage d'une ligne ; `interval` vient de formatInterval (« 7 j »). */
    rhythm: (interval: string) => `Rythme ${interval}`,
    /** Rythme d'un autre soin ; `care` est son libellé (« Engrais »). */
    careRhythm: (care: string, interval: string) => `${care} ${interval}`,
    noReminder: 'Aucun rappel',
  },
  detail: {
    notFound: "Cette plante n'existe plus.",
    backToPlants: 'Retour à Mes plantes',
    plantPhoto: 'Photo de la plante',
    /** Badge d'un soin reporté ; `due` vient de formatDue. */
    postponed: (due: string) => `Reporté · ${due}`,
    /** `due` vient de formatDue (« Dans 3 j »). */
    nextReminder: (due: string) => `Prochain rappel : ${due.toLowerCase()}.`,
    /** `days` vient de t.dates.days (« 3 j »). */
    postponeBy: (days: string) => `Reporter de ${days}`,
    done: 'Fait',
    growthPhoto: 'Photo de croissance',
    deleteLogTitle: 'Supprimer cette entrée ?',
    deleteLogBody: 'Pratique si tu as enregistré un soin par erreur. Le rythme est recalculé.',
    remindersTitle: 'Rappels de soins',
    noReminders: 'Aucun rappel actif. Touche le crayon pour choisir les soins à suivre.',
    /** Durées venues de formatInterval. */
    learnedRhythm: (learned: string, start: string) => `Rythme d'arrosage appris : ${learned} (départ ${start}).`,
    careSheet: 'Fiche de soin',
    fullSheet: 'Fiche complète',
    notes: 'Notes',
    photoJournal: 'Journal photo',
    addMore: '+ Ajouter',
    photoEmpty: 'Une photo de temps en temps, et tu verras ta plante grandir sur une frise.',
    /** `date` vient de formatShort (« 24 nov »). */
    photoOf: (date: string) => `Photo du ${date}`,
    removePhotoTitle: 'Retirer cette photo ?',
    removePhoto: 'Retirer',
    history: 'Historique récent',
    forgotten: '+ Soin oublié',
    historyEmpty: "Aucun soin enregistré pour l'instant.",
    /** Soin saisi après coup ; `label` est le libellé du soin fait (« Arrosée »). */
    backfilled: (label: string) => `${label} · saisi après coup`,
    /** `days` vient de t.dates.days (« 2 j »). */
    postponedLog: (days: string) => `Reporté (+${days})`,
    seeLess: 'Voir moins',
    seeAll: (n: number) => `Voir tout l'historique (${n})`,
    checkSoilNow: 'Vérifier la terre maintenant',
    /** État d'un soin sur sa carte. */
    status: {
      /** `month` vient de monthName (« mars »). */
      outOfSeason: (month: string) => `Hors saison · dès ${month}`,
      winterPause: 'Pause hivernale',
      checkToday: "Vérifier aujourd'hui",
      /** `late` vient de t.dates.days (« 2 j »). */
      checkLate: (late: string) => `À vérifier · ${late} de retard`,
      lateBy: (late: string) => `En retard de ${late}`,
      inDays: (n: number) => `Dans ${n} jour${n > 1 ? 's' : ''}`,
      seasons: { winter: 'Hiver', spring: 'Printemps', summer: 'Été', autumn: 'Automne' },
      /** Échéance lointaine : « Printemps 2027 ». */
      seasonYear: (season: string, year: number) => `${season} ${year}`,
    },
  },
  edit: {
    newTitle: 'Nouvelle plante',
    added: (name: string) => `${name} a rejoint tes plantes`,
    deleteTitle: (name: string) => `Supprimer ${name} ?`,
    deleteBody: "Ses rappels et son historique seront effacés. C'est définitif.",
    choosePhoto: 'Choisir une photo',
    photo: 'Photo',
    nameLabel: 'Nom ou espèce',
    namePlaceholder: 'Ex. Zamioculcas',
    browseCatalogue: 'Parcourir le catalogue',
    allSpecies: 'Toutes les espèces',
    room: 'Pièce',
    newRoom: 'Nouvelle pièce',
    otherRoom: '+ Autre',
    locationLabel: 'Emplacement (facultatif)',
    locationPlaceholder: 'Ex. Fenêtre est',
    tags: 'Tags',
    newTag: 'Nouveau tag',
    addTag: '+ Tag',
    /**
     * Pièces d'extérieur en plus du balcon et du potager des pièces proposées : le rappel de récolte
     * y est affiché même sans fiche du catalogue.
     */
    outdoorRooms: ['Jardin', 'Terrasse'],
    remindersTitle: 'Rappels & rythme de départ',
    /** `interval` vient de formatInterval (« 7 j »). */
    every: (interval: string) => `Tous les ${interval}`,
    disabled: 'Désactivé',
    /** Nom du réglage de rythme d'un soin (lecteur d'écran) ; `care` est son libellé. */
    rhythmOf: (care: string) => `Rythme ${care}`,
    disable: 'Désactiver',
    enable: 'Activer',
    waterHint: "Point de départ : le rythme s'affine ensuite à chaque « Encore humide » ou arrosage.",
    /** `months` vient de monthsLabel (« juillet → octobre »). */
    harvestSeason: (months: string) => `Rappels seulement pendant la saison de récolte : ${months}.`,
    harvestAllYear: "Rappels toute l'année. Choisis une fiche du catalogue pour suivre la saison de récolte.",
    lastWateredTitle: 'Dernier arrosage connu',
    lastWateredHint: "Utile si tu l'as déjà arrosée récemment",
    lastWatered: 'Dernier arrosage',
    unknown: 'Inconnu',
    notesLabel: 'Notes',
    notesPlaceholder: 'Ce que tu as remarqué, le terreau utilisé…',
    sitterLabel: 'Consigne pour le gardien',
    sitterPlaceholder: "Ex. 1 verre d'eau si terre sèche",
    deletePlant: 'Supprimer la plante',
    saveChanges: 'Enregistrer les modifications',
    savePlant: 'Enregistrer la plante',
  },
  /** Choix d'une photo (src/lib/photos.ts). */
  photo: {
    add: 'Ajouter une photo',
    library: 'Galerie',
    camera: 'Appareil photo',
    cameraDeniedTitle: 'Appareil photo indisponible',
    cameraDeniedBody: "Autorise l'accès à l'appareil photo dans les réglages Android.",
  },
};
