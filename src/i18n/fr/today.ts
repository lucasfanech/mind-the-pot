// Écran Aujourd'hui (src/app/(tabs)/index.tsx), conseils et toasts des soins (src/components/care.tsx).
export default {
  title: "Aujourd'hui",
  addPlant: 'Ajouter une plante',
  checkNow: 'À vérifier maintenant',
  /** Nombre de plantes dans une section : « 3 plantes ». */
  plantCount: (n: number) => `${n} plante${n > 1 ? 's' : ''}`,
  overdue: 'En retard doux',
  upcoming: 'À venir cette semaine',
  pastCare: '+ Soin oublié',
  nothingUpcoming: 'Rien de prévu dans les 7 prochains jours.',
  /** Bouton sous les 6 premiers soins à venir. */
  seeMore: (n: number) => `Voir les ${n} autres dans le calendrier`,
  /** Carte focale du soin du jour. */
  hero: {
    todo: 'À faire',
    stillMoist: 'Encore humide',
    snooze: 'Reporter',
    dryWatered: 'Sèche, arrosée',
    done: 'Fait',
  },
  /** Arrosage en retard de n jours : « Prévu hier », « Prévu il y a 3 j ». */
  plannedAgo: (n: number) => (n === 1 ? 'Prévu hier' : `Prévu il y a ${n} j`),
  /** « Rythme 7 j » ; `interval` vient de formatInterval. */
  rhythm: (interval: string) => `Rythme ${interval}`,
  /** Conseil affiché sur la carte focale, par type de soin. */
  hints: {
    water: 'Vérifie la terre sur 2 cm : si elle est sèche au toucher, arrose doucement.',
    mist: 'Brumise le feuillage le matin, avec une eau à température ambiante.',
    fertilize: "Ajoute l'engrais à l'eau d'arrosage, à demi-dose si tu hésites.",
    rotate: "Tourne le pot d'un quart de tour pour que la plante pousse droit.",
    prune: 'Retire les feuilles sèches ou abîmées avec des ciseaux propres.',
    repot: 'Passe à un pot 2 à 3 cm plus grand, avec un terreau frais.',
    harvest: 'Cueille ce qui est mûr, de préférence le matin : la plante continue de produire.',
  },
  /** Verbe court affiché dans les listes (« Vérifier la terre », « Brumiser »…). */
  actions: {
    water: 'Vérifier la terre',
    mist: 'Brumiser',
    fertilize: 'Engrais',
    rotate: 'Tourner le pot',
    prune: 'Tailler',
    repot: 'Rempoter',
    harvest: 'Récolter',
  },
  toast: {
    /** Soin fait, sans tâche retrouvée. */
    done: 'Soin enregistré · Rythme gardé',
    /** `done` : libellé du soin fait (« Arrosée ») ; n : jours avant le prochain rappel. */
    doneNext: (done: string, n: number) => `${done} · prochain rappel dans ${n} j`,
    /** Arrosage reporté de n jours ; `interval` : nouveau rythme s'il a changé. */
    snoozedWater: (n: number, interval?: string) =>
      `Compris, on laisse la terre respirer. Prochaine vérif dans ${n} j${interval ? ` (rythme ajusté à ${interval})` : ''}.`,
    /** Autre soin reporté de n jours. */
    snoozed: (n: number, interval?: string) => `Reporté de ${n} j${interval ? ` (rythme ajusté à ${interval})` : ''}.`,
  },
};
