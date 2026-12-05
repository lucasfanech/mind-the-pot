// Soins, saisons et notifications (src/lib/care.ts, src/lib/notifications.ts).
export default {
  labels: {
    water: 'Arrosage',
    fertilize: 'Engrais',
    mist: 'Brumisation',
    rotate: 'Rotation',
    prune: 'Taille',
    repot: 'Rempotage',
    harvest: 'Récolte',
  },
  /** Entrée d'historique d'un soin fait. */
  done: {
    water: 'Arrosée',
    fertilize: 'Engrais donné',
    mist: 'Brumisée',
    rotate: 'Tournée vers la lumière',
    prune: 'Taillée',
    repot: 'Rempotée',
    harvest: 'Récolte faite',
  },
  /** Note enregistrée avec un report d'arrosage « Encore humide ». */
  stillMoistNote: 'Terre humide',
  seasonWinter: 'Hiver (-30 %)',
  seasonSummer: 'Été (+15 %)',
  notif: {
    channelName: 'Rappel du jour',
    channelDescription: 'Une notification groupée le matin, et le soir si tu le choisis',
    morningTitle: 'Mind the Pot',
    morningTitleMany: (n: number) => `Bonjour ! ${n} plantes t'attendent`,
    eveningTitle: 'Petit rappel du soir',
    /** Une plante à vérifier (arrosage). */
    checkOne: (plant: string) => `Vérifie la terre de ta ${plant}. Encore humide ? On décale sans souci.`,
    /** Un autre soin pour une plante ; `care` est le libellé du soin (« Engrais »). */
    careOne: (plant: string, care: string) => `${plant} : ${care.toLowerCase()} prévu aujourd'hui.`,
    /** Plusieurs plantes dont au moins un arrosage. */
    checkMany: (plant: string, others: number) =>
      `Vérifie la terre de ta ${plant} et de ${others} autre${others > 1 ? 's' : ''} plante${others > 1 ? 's' : ''}.`,
    careMany: (n: number) => `Bonjour ! ${n} plantes aimeraient un petit soin aujourd'hui.`,
    eveningCheckOne: (plant: string) => `La terre de ta ${plant} n'a pas encore été vérifiée aujourd'hui. Deux secondes suffisent.`,
    eveningCareOne: (plant: string, care: string) => `${plant} : ${care.toLowerCase()} encore à faire aujourd'hui. Tu peux aussi reporter.`,
    eveningMany: (n: number) => `Il reste ${n} plantes à regarder aujourd'hui. Pas de pression : un report, c'est aussi une réponse.`,
  },
};
