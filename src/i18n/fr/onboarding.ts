// Premier lancement (src/app/onboarding.tsx). Premier écran vu, et présent sur les captures du store.
export default {
  stepOf: (current: number, total: number) => `Étape ${current} sur ${total}`,
  skip: 'Passer',

  // Écran 1
  checkSoil: 'Vérifie la terre',
  notRigid: "Plutôt qu'un ordre rigide",
  headline: 'Un rythme calme qui apprend de tes plantes.',
  body: "Si la terre est encore humide, reporte d'un geste : Mind the Pot ajuste automatiquement le prochain rappel. Zéro culpabilité, une seule notif par jour.",
  freeTitle: 'Gratuit pour la vie des plantes',
  freeBody: 'Plantes illimitées · Aucun compte requis',
  addFirst: 'Ajouter ma première plante',
  explore: 'Explorer avec des exemples',

  // Écran 3 : aperçu de la notification du matin
  now: 'Maintenant',
  previewMany: "Bonjour ! 3 plantes aimeraient que tu jettes un œil à leur terre aujourd'hui.",
  previewOne: "Bonjour ! Ta plante aimerait que tu jettes un œil à sa terre aujourd'hui.",
  notifHeadline: 'Une seule notification, le matin.',
  notifBody: (time: string) =>
    `Mind the Pot regroupe tout ce qui arrive à échéance dans un seul rappel à ${time}. Pas d'alerte par plante, jamais d'« URGENT ». L'heure se change dans les réglages.`,
  enable: 'Activer le rappel du matin',
  later: 'Plus tard',
};
