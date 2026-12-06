// Mode plant-sitter : écran du propriétaire, page du gardien, checklist et lien partagé (src/lib/sitter.ts).
export default {
  // Côté propriétaire (src/app/plant-sitter.tsx)
  title: 'Mode Plant-Sitter',
  backToSettings: 'Retour aux réglages',
  ownerSide: 'Côté propriétaire',
  intro: 'Partage une checklist claire sans obliger ton proche à créer un compte.',
  nameLabel: 'Ton prénom (affiché au gardien)',
  namePlaceholder: 'Ex. Camille',
  start: 'Départ',
  duration: 'Durée',
  pinLabel: "Code PIN d'accès",
  copyLink: 'Copier le lien',
  share: 'Partager',
  newPin: 'Nouveau code',
  howItWorks:
    'Ton proche ouvre le lien avec Mind the Pot (gratuite), saisit le code et coche au fur et à mesure. Envoie le code par un autre canal que le lien.',
  previewTitle: 'Aperçu côté gardien',
  noPlants: 'Ajoute des plantes pour préparer la checklist.',
  /** Prénom mis dans le lien quand le propriétaire n'en a pas saisi (lu par le gardien dans `dayTitle`, `lockHeader`). */
  ownerFallback: 'moi',
  copied: (pin: string) => `Lien copié · envoie le code ${pin} séparément`,
  /** Message envoyé au gardien avec le lien (dans la langue du propriétaire). */
  shareMessage: (range: string, link: string) =>
    `Merci de veiller sur mes plantes du ${range} 🌿\nOuvre ce lien avec l'app Mind the Pot (gratuite, sans compte) :\n${link}\n\nJe t'envoie le code PIN à part.`,

  // Aperçu et page du gardien (src/app/gardien.tsx)
  noAccount: 'Sans compte',
  dayTitle: (owner: string, day: number) => `Chez ${owner} · Jour ${day}`,
  /** Aperçu côté propriétaire sans prénom saisi. */
  dayTitleYours: (day: number) => `Chez toi · Jour ${day}`,
  /** Puce d'un jour de garde : « J2 · 13 déc ». */
  dayChip: (day: number, date: string) => `J${day} · ${date}`,
  unavailableTitle: 'Lien de garde indisponible',
  unavailableBody: "Ce lien de garde a expiré ou n'est pas complet. Demande un nouveau lien à ton proche.",
  sitterTitle: 'Garde de plantes',
  lockHeader: (owner: string, range: string) => `Chez ${owner} · ${range}`,
  enterPin: 'Saisis le code PIN reçu à part pour ouvrir la checklist. Pas besoin de compte.',
  pinInputLabel: 'Code PIN',
  wrongPin: 'Code PIN incorrect. Vérifie le message de ton proche.',
  openChecklist: 'Ouvrir la checklist',
  doubtTip: 'En cas de doute, touche la terre : si elle colle encore aux doigts, on attend.',

  // Checklist (src/components/SitterChecklist.tsx)
  nothingThatDay: 'Rien à faire ce jour-là. Profite !',
  doneAt: (time: string) => `Fait à ${time}`,
  /** Soins du jour à la suite de la consigne : « arrosage, brumisation ». */
  careList: (labels: string[]) => labels.map((l) => l.toLowerCase()).join(', '),

  // Lien partagé (src/lib/sitter.ts)
  /** Consigne par défaut quand la plante doit être arrosée pendant la garde. */
  checkSoilInstruction: 'Vérifier la terre, arroser si sèche',
};
