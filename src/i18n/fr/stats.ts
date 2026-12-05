// Écran Suivi (src/app/(tabs)/suivi.tsx) et graphique des soins par semaine (src/components/WeeklyBars.tsx).
export default {
  title: 'Suivi',
  subtitle: 'Tes soins, sans compteur de culpabilité',
  empty: {
    title: 'Ton suivi commence au premier soin',
    body: "Chaque arrosage, engrais ou récolte s'inscrit ici avec sa date et son heure. Tu verras aussi les rythmes que l'app apprend pour chaque plante.",
  },
  last30: 'Soins ces 30 derniers jours',
  sameAsBefore: 'Autant que les 30 jours précédents',
  /** Écart avec les 30 jours précédents (jamais 0) : « +3 par rapport… », « −2 par rapport… ». */
  vsBefore: (delta: number) => `${delta > 0 ? '+' : '−'}${Math.abs(delta)} par rapport aux 30 jours précédents`,
  tiles: {
    water: 'Arrosages',
    waterNote: '30 derniers jours',
    saved: 'Arrosages évités',
    savedNote: 'terre encore humide',
    streak: "Semaines d'affilée",
    streakNote: 'avec au moins un soin',
    plants: 'Plantes suivies',
    remindersNote: (n: number) => `${n} rappel${n > 1 ? 's' : ''} actif${n > 1 ? 's' : ''}`,
  },
  perWeek: 'Soins par semaine',
  byType: 'Par type de soin',
  days30: '30 jours',
  rhythms: 'Rythmes appris',
  rhythmsEmpty: "Les rythmes d'arrosage s'affinent à chaque vérification de la terre. Les ajustements apparaîtront ici.",
  journal: 'Journal',
  entries: (n: number) => `${n} entrée${n > 1 ? 's' : ''}`,
  all: 'Tous',
  deletedPlant: 'Plante supprimée',
  seeMore: (n: number) => `Voir plus (${n})`,
  /** Entrée de journal d'un report de n jours (la note éventuelle est ajoutée après). */
  snoozed: (n: number) => `Reporté (+${n} j)`,
  /** Graphique des soins par semaine. */
  bars: {
    count: (n: number) => `${n} soin${n > 1 ? 's' : ''}`,
    thisWeek: 'cette semaine',
    /** `date` : date courte du lundi (« 24 nov »). */
    weekOf: (date: string) => `semaine du ${date}`,
    /** Lecteur d'écran sur une colonne : « Semaine du 24 nov : 3 soins ». */
    columnA11y: (date: string, n: number) => `Semaine du ${date} : ${n} soin${n > 1 ? 's' : ''}`,
    /** Repère sous la dernière colonne. */
    axisThisWeek: 'Cette semaine',
  },
};
