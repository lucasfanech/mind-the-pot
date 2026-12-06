// Interface des guides pas à pas (les titres, résumés et étapes sont dans guidesData.ts).
export default {
  // Liste (src/app/guides/index.tsx)
  title: 'Guides',
  intro: 'Des gestes simples, une étape à la fois.',
  progress: (done: number, total: number) => `${done} sur ${total} déjà lus.`,
  count: (total: number) => `${total} guides de 2 à 10 minutes.`,

  // Guide (src/app/guides/[id].tsx)
  notFound: "Ce guide n'existe pas.",
  close: 'Fermer le guide',
  meta: (steps: number, minutes: number) => `${steps} étape${steps > 1 ? 's' : ''} · ${minutes} min`,
  stepOf: (step: number, total: number) => `Étape ${step} sur ${total}`,
  showAll: 'Voir toutes les étapes',
  stepByStep: 'Revenir étape par étape',
  previous: 'Précédent',
  next: 'Suivant',
  done: "C'est fait",
  /** Toast à la fin d'un guide. */
  finished: (title: string) => `Guide terminé : ${title}`,
};
