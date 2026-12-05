// Mots et composants partagés par plusieurs écrans. Un texte propre à un écran va dans le fichier de cet écran.
export default {
  back: 'Retour',
  cancel: 'Annuler',
  undo: 'Annuler',
  save: 'Enregistrer',
  delete: 'Supprimer',
  edit: 'Modifier',
  close: 'Fermer',
  ok: 'OK',
  add: 'Ajouter',
  continue: 'Continuer',
  /** « Libellé : valeur » (espace avant les deux-points en français). */
  labelValue: (label: string, value: string) => `${label} : ${value}`,
  /** Éléments d'une liste courte : « A, B et C ». */
  list: (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} et ${items[items.length - 1]}`),
  themeToggle: 'Basculer mode clair/sombre',
  /** Interrupteur (PillToggle). */
  on: 'Actif',
  off: 'Inactif',
  /** Pas-à-pas (Stepper), libellé d'accessibilité. */
  decrease: (label: string) => `Diminuer ${label}`,
  increase: (label: string) => `Augmenter ${label}`,
  ad: 'Publicité',
  tabs: {
    index: "Aujourd'hui",
    plantes: 'Plantes',
    calendrier: 'Calendrier',
    suivi: 'Suivi',
    reglages: 'Réglages',
  },
  allDone: {
    title: 'Tout le monde a bu à sa soif',
    body: (time: string) => `Plus rien à vérifier aujourd'hui. Profite de ta journée, on se retrouve demain à ${time}.`,
  },
  emptyPlants: {
    title: 'Ton rebord de fenêtre est prêt',
    body: 'Ajoute ta première plante en 15 secondes pour démarrer un rythme sur mesure.',
    add: 'Ajouter une plante',
    samples: 'Explorer avec des exemples',
  },
};
