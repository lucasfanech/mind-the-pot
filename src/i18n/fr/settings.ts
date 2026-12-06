// Écran Réglages (src/app/(tabs)/reglages.tsx).
export default {
  title: 'Réglages',

  reminders: {
    header: 'Rappels calmes',
    grouped: 'Notification groupée',
    off: 'Désactivée : rien ne sonne',
    twicePerDay: '2 notifs par jour maximum : matin, et soir si besoin',
    oncePerDay: '1 seule notif par jour maximum',
    hour: 'Heure',
    minutes: 'Minutes',
    /** Valeur du sélecteur d'heure ; `h` est déjà sur deux chiffres (« 08 »). */
    hourValue: (h: string) => `${h} h`,
    minuteValue: (m: string) => `${m} min`,
    evening: 'Rappel du soir',
    eveningSubtitle: 'Seulement si un soin du jour reste à faire',
    eveningHour: 'Heure du soir',
    eveningHourA11y: 'Heure du rappel du soir',
    seasonal: 'Ajustement saisonnier',
    seasonalSubtitle: "Allonge les intervalles en hiver (+30 %), les raccourcit un peu l'été et met l'engrais en pause",
    /** Sous-ligne de l'ajustement saisonnier : hémisphère des saisons et du calendrier du potager. */
    hemisphere: 'Hémisphère',
    hemisphereAuto: 'Auto',
    hemisphereNorth: 'Nord',
    hemisphereSouth: 'Sud',
    winterNorth: 'Hiver de décembre à février',
    winterSouth: 'Hiver de juin à août',
    /** Mode Auto : `winter` est winterNorth ou winterSouth. */
    fromRegion: (winter: string) => `${winter}, selon la région du téléphone`,
    blockedTitle: 'Notifications bloquées',
    blockedBody: 'Active les notifications de Mind the Pot dans les réglages Android pour recevoir le rappel du matin.',
    later: 'Plus tard',
    openSettings: 'Ouvrir les réglages',
  },

  appearance: {
    header: 'Apparence',
    theme: 'Thème',
    themeAuto: 'Auto',
    themeLight: 'Clair',
    themeDark: 'Sombre',
    accent: "Couleur d'accent",
    accentA11y: (name: string) => `Accent ${name}`,
    /** Noms des couleurs d'accent (src/theme/colors.ts). */
    accents: {
      sarcelle: 'Sarcelle',
      sauge: 'Sauge',
      prune: 'Prune',
      ocre: 'Ocre',
      nuit: 'Nuit',
    },
    language: 'Langue',
    /** Option « langue du téléphone » ; `name` est le nom de la langue qu'elle donne, dans cette langue (« English »). */
    languageSystem: (name: string) => `Langue du téléphone (${name})`,
  },

  sharing: {
    header: 'Partage & foyer',
    sitter: 'Mode Plant-Sitter',
    sitterSubtitle: 'Lien protégé par PIN, sans compte',
    household: 'Foyer partagé & Mind the Pot+',
    householdSubtitle: 'Partage du foyer en préparation',
  },

  ads: {
    header: 'Publicité & confidentialité',
    plusActive: 'Mind the Pot+ actif',
    plusActiveSubtitle: "Aucune publicité · Gérer l'abonnement dans Google Play",
    plusSimulated: 'Mind the Pot+ simulé',
    plusSimulatedSubtitle: 'Build de dev : aucune publicité',
    removeAds: 'Retirer les publicités',
    removeAdsSubtitle: 'Avec Mind the Pot+',
    adPrivacy: 'Confidentialité des publicités',
    adPrivacySubtitle: 'Revoir ou retirer ton consentement',
    privacyPolicy: 'Politique de confidentialité',
    privacyPolicySubtitle: "Ce que l'app garde, et ce qu'elle envoie",
  },

  /** Section visible seulement dans les builds de développement. */
  dev: {
    header: 'Développement',
    simulatePlus: 'Simuler Mind the Pot+',
    simulatePlusSubtitle: 'Build de dev uniquement : coupe toutes les pubs',
    showInterstitial: "Afficher l'interstitiel de test",
    showInterstitialSubtitle: 'Sans attendre le rythme des pubs',
    interstitialNotLoaded: 'Interstitiel pas encore chargé',
    resetConsent: 'Réinitialiser le consentement pub',
    resetConsentSubtitle: 'Le formulaire revient au prochain lancement',
    consentReset: "Consentement effacé : relance l'app",
  },

  data: {
    header: 'Données',
    samples: "Ajouter des plantes d'exemple",
    samplesSubtitle: "Pour découvrir l'app avec un foyer type",
    samplesAdded: "Plantes d'exemple ajoutées",
    reset: 'Tout effacer',
    resetSubtitle: (n: number) => `${n} plante${n > 1 ? 's' : ''} · stockées uniquement sur ce téléphone`,
    resetConfirmTitle: 'Tout effacer ?',
    resetConfirmBody: 'Toutes tes plantes, rappels et historiques seront supprimés de ce téléphone. Impossible de revenir en arrière.',
    resetConfirm: 'Tout effacer',
  },

  /** Pied de page ; `version` peut être vide. */
  footer: (version: string) => `Mind the Pot ${version} · gratuit pour la vie des plantes`,
};
