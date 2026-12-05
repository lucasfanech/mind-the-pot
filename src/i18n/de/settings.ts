// Einstellungen (de). Gleiche Form wie ../fr/settings.ts.
import type { Dict } from '../fr/index.ts';

export default {
  title: 'Einstellungen',

  reminders: {
    header: 'Sanfte Erinnerungen',
    grouped: 'Gebündelte Benachrichtigung',
    off: 'Aus: nichts klingelt',
    twicePerDay: 'Höchstens 2 pro Tag: morgens, abends nur bei Bedarf',
    oncePerDay: 'Höchstens 1 Benachrichtigung pro Tag',
    hour: 'Stunde',
    minutes: 'Minuten',
    hourValue: (h: string) => `${h} Uhr`,
    minuteValue: (m: string) => `${m} Min.`,
    evening: 'Abenderinnerung',
    eveningSubtitle: 'Nur wenn heute noch Pflege ansteht',
    eveningHour: 'Uhrzeit am Abend',
    eveningHourA11y: 'Uhrzeit der Abenderinnerung',
    seasonal: 'Saisonale Anpassung',
    seasonalSubtitle: 'Längere Abstände im Winter (+30 %), etwas kürzere im Sommer und Düngepause',
    blockedTitle: 'Benachrichtigungen blockiert',
    blockedBody: 'Erlaube Benachrichtigungen für Mind the Pot in den Android-Einstellungen, um die Morgenerinnerung zu bekommen.',
    later: 'Später',
    openSettings: 'Einstellungen öffnen',
  },

  appearance: {
    header: 'Darstellung',
    theme: 'Design',
    themeAuto: 'Auto',
    themeLight: 'Hell',
    themeDark: 'Dunkel',
    accent: 'Akzentfarbe',
    accentA11y: (name: string) => `Akzentfarbe ${name}`,
    accents: {
      sarcelle: 'Petrol',
      sauge: 'Salbei',
      prune: 'Pflaume',
      ocre: 'Ocker',
      nuit: 'Nacht',
    },
    language: 'Sprache',
    languageSystem: (name: string) => `Gerätesprache (${name})`,
  },

  sharing: {
    header: 'Teilen & Haushalt',
    sitter: 'Pflanzensitter-Modus',
    sitterSubtitle: 'PIN-geschützter Link, ohne Konto',
    household: 'Geteilter Haushalt & Mind the Pot+',
    householdSubtitle: 'Haushalt teilen: in Vorbereitung',
  },

  ads: {
    header: 'Werbung & Datenschutz',
    plusActive: 'Mind the Pot+ aktiv',
    plusActiveSubtitle: 'Keine Werbung · Abo in Google Play verwalten',
    plusSimulated: 'Mind the Pot+ simuliert',
    plusSimulatedSubtitle: 'Dev-Build: keine Werbung',
    removeAds: 'Werbung entfernen',
    removeAdsSubtitle: 'Mit Mind the Pot+',
    adPrivacy: 'Datenschutz bei Anzeigen',
    adPrivacySubtitle: 'Einwilligung prüfen oder widerrufen',
    privacyPolicy: 'Datenschutzerklärung',
    privacyPolicySubtitle: 'Was die App speichert und was sie sendet',
  },

  dev: {
    header: 'Entwicklung',
    simulatePlus: 'Mind the Pot+ simulieren',
    simulatePlusSubtitle: 'Nur im Dev-Build: schaltet alle Anzeigen ab',
    showInterstitial: 'Test-Interstitial zeigen',
    showInterstitialSubtitle: 'Ohne auf den Anzeigenrhythmus zu warten',
    interstitialNotLoaded: 'Interstitial noch nicht geladen',
    resetConsent: 'Werbe-Einwilligung zurücksetzen',
    resetConsentSubtitle: 'Das Formular erscheint beim nächsten Start wieder',
    consentReset: 'Einwilligung gelöscht: starte die App neu',
  },

  data: {
    header: 'Daten',
    samples: 'Beispielpflanzen hinzufügen',
    samplesSubtitle: 'Entdecke die App mit einem Beispielhaushalt',
    samplesAdded: 'Beispielpflanzen hinzugefügt',
    reset: 'Alles löschen',
    resetSubtitle: (n: number) => `${n} ${n === 1 ? 'Pflanze' : 'Pflanzen'} · nur auf diesem Telefon gespeichert`,
    resetConfirmTitle: 'Alles löschen?',
    resetConfirmBody: 'Alle deine Pflanzen, Erinnerungen und Verläufe werden von diesem Telefon gelöscht. Das lässt sich nicht rückgängig machen.',
    resetConfirm: 'Alles löschen',
  },

  footer: (version: string) => `Mind the Pot ${version} · kostenlos, für ein langes Pflanzenleben`,
} satisfies Dict['settings'];
