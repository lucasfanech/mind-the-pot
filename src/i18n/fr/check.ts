// Vérification de la terre (src/app/verifier/[id].tsx) et soin oublié (src/app/soin-passe.tsx).

export default {
  // ---------- Vérifier la terre ----------
  noWaterTask: "Cette plante n'a pas de rappel d'arrosage.",
  backToToday: "Retour à Aujourd'hui",
  /** Dernier arrosage, sous le nom de la plante. */
  lastWateredUnknown: 'Dernier arrosage inconnu',
  wateredToday: "Arrosée aujourd'hui",
  lastWateredAgo: (n: number) => `Dernier arrosage il y a ${n} j`,
  soilQuestion: 'Comment est la terre à 2 cm ?',
  guideA11y: 'Guide : savoir si la terre est sèche',
  guideLink: 'Le guide',
  /** Explication du bouton « Encore humide ». */
  moist: {
    /** Vérification en avance, revue à la date prévue (dans n jours). */
    earlyAsPlanned: (n: number) =>
      `Pas encore prévue : si c'est encore humide, c'est normal. Prochaine vérif dans ${n} j, comme prévu.`,
    /** Vérification en avance, revue dans n jours au lieu des `planned` jours prévus. */
    earlySooner: (n: number, planned: number) =>
      `Pas encore prévue : si c'est encore humide, c'est normal. On revérifiera dans ${n} j au lieu de ${planned}, sans changer son rythme.`,
    /** Le report allongera le rythme ; `interval` : nouveau rythme (formatInterval). */
    lengthen: (interval: string) =>
      `Si c'est encore frais ou humide, reporte : Mind the Pot allongera automatiquement son intervalle à ${interval}.`,
    /** Report de n jours sans changer le rythme. */
    snooze: (n: number) => `Si c'est encore frais ou humide, reporte de ${n} j sans culpabilité.`,
  },
  /** « Rythme actuel : 7 j », avec la mention de saison si le rythme est modulé. */
  currentRhythm: (interval: string, seasonAdjusted: boolean) =>
    `Rythme actuel : ${interval}${seasonAdjusted ? ' (ajusté pour la saison)' : ''}`,
  /** Bandeau après le geste. */
  feedback: {
    watered: 'Arrosée',
    /** n : jours avant la prochaine vérification (1 = demain). */
    wateredNext: (n: number) =>
      `Arrosée · prochaine vérif ${n === 0 ? "aujourd'hui" : n === 1 ? 'demain' : `dans ${n} j`}`,
    /** Report de n jours qui change le rythme ; `interval` : nouveau rythme. */
    snoozedNewInterval: (n: number, interval: string) =>
      `Prochaine vérif dans ${n} jour${n > 1 ? 's' : ''} · Nouvel intervalle : ${interval}`,
    /** Report de n jours qui garde le rythme. */
    snoozedSameInterval: (n: number, interval: string) =>
      `Prochaine vérif dans ${n} jour${n > 1 ? 's' : ''} · Rythme inchangé : ${interval}`,
  },
  water: "Sèche, j'arrose",
  /** Vérification en avance : revoir dans n jours. */
  moistEarly: (n: number) => `Encore humide, revoir dans ${n} j`,
  moistSnooze: (n: number) => `Encore humide, reporter (+${n} j)`,
  otherDelay: 'Autre délai',
  delayTitle: 'Reporter de combien ?',
  /** Choix du délai : « 1 jour », « 5 jours ». */
  delayDays: (n: number) => `${n} jour${n > 1 ? 's' : ''}`,

  // ---------- Soin oublié ----------
  pastTitle: 'Soin oublié',
  pastIntro: "Tu l'as arrosée hier ? Enregistre-le ici pour garder son rythme juste.",
  addPlantFirst: "Ajoute d'abord une plante.",
  plant: 'Plante',
  care: 'Soin',
  when: 'Quand ?',
  daysElapsed: 'Jours écoulés',
  whatTime: 'À quelle heure ? (facultatif)',
  careHour: 'Heure du soin',
  unknownHour: 'Inconnue',
  /** Heure seule, `hour` sur deux chiffres : « 08 h ». */
  hour: (hour: string) => `${hour} h`,
  minutes: 'Minutes',
  note: 'Note (facultatif)',
  notePlaceholder: 'Ex. arrosée par la voisine',
  savePast: 'Enregistrer un soin passé',
  /** Toast : `done` « Arrosée », fait il y a n jours (0 = aujourd'hui), `time` « 08:30 » si connue. */
  pastSaved: (done: string, n: number, time?: string) =>
    `${done} · ${n === 0 ? "aujourd'hui" : n === 1 ? 'hier' : `il y a ${n} j`}${time ? ` à ${time}` : ''} · rythme recalculé`,
};
