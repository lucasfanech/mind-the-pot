// Schermata impostazioni (it). Stessa forma di ../fr/settings.ts.
import type { Dict } from '../fr/index.ts';

export default {
  title: 'Impostazioni',

  reminders: {
    header: 'Promemoria tranquilli',
    grouped: 'Notifica raggruppata',
    off: 'Disattivata: non suona niente',
    twicePerDay: 'Massimo 2 notifiche al giorno: al mattino, e la sera se serve',
    oncePerDay: 'Massimo 1 notifica al giorno',
    hour: 'Ora',
    minutes: 'Minuti',
    hourValue: (h: string) => h,
    minuteValue: (m: string) => `${m} min`,
    evening: 'Promemoria serale',
    eveningSubtitle: 'Solo se oggi resta ancora qualcosa da fare',
    eveningHour: 'Ora serale',
    eveningHourA11y: 'Ora del promemoria serale',
    seasonal: 'Adattamento stagionale',
    seasonalSubtitle: "Allunga gli intervalli in inverno (+30%), li accorcia un po' in estate e sospende il concime",
    hemisphere: 'Emisfero',
    hemisphereAuto: 'Auto',
    hemisphereNorth: 'Nord',
    hemisphereSouth: 'Sud',
    winterNorth: 'Inverno da dicembre a febbraio',
    winterSouth: 'Inverno da giugno ad agosto',
    fromRegion: (winter: string) => `${winter}, in base alla regione del telefono`,
    blockedTitle: 'Notifiche bloccate',
    blockedBody: 'Attiva le notifiche di Mind the Pot nelle impostazioni di Android per ricevere il promemoria del mattino.',
    later: 'Più tardi',
    openSettings: 'Apri impostazioni',
  },

  appearance: {
    header: 'Aspetto',
    theme: 'Tema',
    themeAuto: 'Auto',
    themeLight: 'Chiaro',
    themeDark: 'Scuro',
    accent: "Colore d'accento",
    accentA11y: (name: string) => `Colore ${name}`,
    accents: {
      sarcelle: 'Petrolio',
      sauge: 'Salvia',
      prune: 'Prugna',
      ocre: 'Ocra',
      nuit: 'Notte',
    },
    language: 'Lingua',
    languageSystem: (name: string) => `Lingua del telefono (${name})`,
  },

  sharing: {
    header: 'Condivisione e casa',
    sitter: 'Modalità plant sitter',
    sitterSubtitle: 'Link protetto da PIN, senza account',
    household: 'Casa condivisa e Mind the Pot+',
    householdSubtitle: 'Condivisione della casa in preparazione',
  },

  ads: {
    header: 'Pubblicità e privacy',
    plusActive: 'Mind the Pot+ attivo',
    plusActiveSubtitle: "Nessuna pubblicità · Gestisci l'abbonamento su Google Play",
    plusSimulated: 'Mind the Pot+ simulato',
    plusSimulatedSubtitle: 'Build di sviluppo: nessuna pubblicità',
    removeAds: 'Rimuovi la pubblicità',
    removeAdsSubtitle: 'Con Mind the Pot+',
    adPrivacy: 'Privacy degli annunci',
    adPrivacySubtitle: 'Rivedi o ritira il tuo consenso',
    privacyPolicy: 'Informativa sulla privacy',
    privacyPolicySubtitle: "Cosa conserva l'app e cosa invia",
  },

  dev: {
    header: 'Sviluppo',
    simulatePlus: 'Simula Mind the Pot+',
    simulatePlusSubtitle: 'Solo build di sviluppo: toglie tutta la pubblicità',
    showInterstitial: "Mostra l'interstitial di prova",
    showInterstitialSubtitle: 'Senza aspettare il ritmo degli annunci',
    interstitialNotLoaded: 'Interstitial non ancora caricato',
    resetConsent: 'Reimposta il consenso pubblicitario',
    resetConsentSubtitle: 'Il modulo ricompare al prossimo avvio',
    consentReset: "Consenso cancellato: riavvia l'app",
  },

  data: {
    header: 'Dati',
    samples: 'Aggiungi piante di esempio',
    samplesSubtitle: "Per scoprire l'app con una casa tipo",
    samplesAdded: 'Piante di esempio aggiunte',
    reset: 'Cancella tutto',
    resetSubtitle: (n: number) =>
      n === 1 ? '1 pianta · salvata solo su questo telefono' : `${n} piante · salvate solo su questo telefono`,
    resetConfirmTitle: 'Cancellare tutto?',
    resetConfirmBody: 'Tutte le tue piante, i promemoria e lo storico verranno eliminati da questo telefono. Non si può tornare indietro.',
    resetConfirm: 'Cancella tutto',
  },

  footer: (version: string) => `Mind the Pot ${version} · gratis, per la vita delle piante`,
} satisfies Dict['settings'];
