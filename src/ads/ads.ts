// Publicités AdMob de Mind the Pot (version gratuite ; aucune pub avec Mind the Pot+).
//
// Règles suivies (AdMob, Google Play) :
// - consentement RGPD (UMP) recueilli avant d'initialiser le SDK ou de demander une pub ;
// - pubs de test (TestIds) dans toutes les builds de dev : on ne demande jamais de vraies pubs en dev ;
// - public 13 ans et plus, pas destiné aux enfants, contenu publicitaire plafonné à « PG » ;
// - bannières intégrées au contenu de 3 écrans de lecture (Suivi, Guides, catalogue), jamais sous un
//   bouton flottant ni à côté d'un bouton d'action ;
// - interstitiel vidéo seulement à une pause naturelle, plafonné par `pacing.ts`.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from 'react-native';
import mobileAds, {
  AdEventType,
  AdsConsent,
  AdsConsentDebugGeography,
  AdsConsentPrivacyOptionsRequirementStatus,
  InterstitialAd,
  MaxAdContentRating,
  TestIds,
  type AdsConsentInfo,
} from 'react-native-google-mobile-ads';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { countPause, initialPacing, interstitialAllowed, markShown, type PacingState } from '@/ads/pacing';
import { useStore } from '@/store/store';

/** Blocs d'annonces de production (console AdMob, app « Mind the Pot »). */
const PROD_UNITS = {
  /** « Bannière dans le contenu » */
  banner: 'ca-app-pub-3147810181691109/3595006249',
  /** « Interstitiel vidéo (pauses naturelles) », vidéo uniquement */
  interstitial: 'ca-app-pub-3147810181691109/1529301449',
};

export const UNITS = {
  banner: __DEV__ ? TestIds.ADAPTIVE_BANNER : PROD_UNITS.banner,
  interstitial: __DEV__ ? TestIds.INTERSTITIAL_VIDEO : PROD_UNITS.interstitial,
};

interface AdsState {
  /** Consentement obtenu et SDK initialisé : les bannières peuvent se charger. */
  ready: boolean;
  /** L'utilisateur doit pouvoir revoir son choix (entrée « Confidentialité des publicités »). */
  privacyRequired: boolean;
  /** Un interstitiel couvre l'écran. */
  showing: boolean;
}

export const useAds = create<AdsState>(() => ({ ready: false, privacyRequired: false, showing: false }));

/** Compteurs du rythme des pubs plein écran, gardés entre deux lancements. */
const usePacing = create<{ pacing: PacingState }>()(
  persist(() => ({ pacing: initialPacing(Date.now()) }), {
    name: 'mind-the-pot-ads',
    storage: createJSONStorage(() => AsyncStorage),
  }),
);

const adsAllowed = () => !useStore.getState().plusActive;

/** Vrai quand une bannière peut s'afficher (pas d'abonnement Plus, consentement et SDK prêts). */
export function useAdsEnabled() {
  const ready = useAds((s) => s.ready);
  const plus = useStore((s) => s.plusActive);
  return ready && !plus;
}

const sessionStart = Date.now();
let started = false;

function applyConsentInfo(info: AdsConsentInfo) {
  useAds.setState({ privacyRequired: info.privacyOptionsRequirementStatus === AdsConsentPrivacyOptionsRequirementStatus.REQUIRED });
}

/** Consentement d'abord, puis initialisation et préchargement. Sans effet pour un abonné Plus. */
export async function initAds() {
  if (started || !adsAllowed()) return;
  started = true;
  try {
    // En dev, on se place dans l'Espace économique européen pour voir le formulaire de consentement.
    await AdsConsent.gatherConsent(__DEV__ ? { debugGeography: AdsConsentDebugGeography.EEA } : undefined);
  } catch {
    // Formulaire indisponible (hors ligne, message non publié) : canRequestAds tranche.
  }
  let canRequest = false;
  try {
    const info = await AdsConsent.getConsentInfo();
    canRequest = info.canRequestAds;
    applyConsentInfo(info);
  } catch {
    // Pas d'information de consentement : aucune pub.
  }
  if (!canRequest) {
    started = false;
    return;
  }
  try {
    await mobileAds().setRequestConfiguration({
      maxAdContentRating: MaxAdContentRating.PG,
      tagForChildDirectedTreatment: false,
      tagForUnderAgeOfConsent: false,
    });
    await mobileAds().initialize();
  } catch {
    started = false;
    return;
  }
  useAds.setState({ ready: true });
  loadInterstitial();
}

/** Formulaire Google pour revoir ou retirer son consentement (obligatoire quand UMP le demande). */
export async function showPrivacyOptions() {
  try {
    applyConsentInfo(await AdsConsent.showPrivacyOptionsForm());
  } catch {
    // Formulaire indisponible.
  }
}

/* ---------- interstitiel vidéo ---------- */

let interstitial: InterstitialAd | null = null;
let interstitialLoaded = false;
let retryTimer: ReturnType<typeof setTimeout> | undefined;

function loadInterstitial() {
  if (!UNITS.interstitial || !adsAllowed()) return;
  if (!interstitial) {
    interstitial = InterstitialAd.createForAdRequest(UNITS.interstitial);
    interstitial.addAdEventListener(AdEventType.LOADED, () => {
      interstitialLoaded = true;
    });
    interstitial.addAdEventListener(AdEventType.CLOSED, () => {
      useAds.setState({ showing: false });
      loadInterstitial();
    });
    interstitial.addAdEventListener(AdEventType.ERROR, () => {
      interstitialLoaded = false;
      useAds.setState({ showing: false });
      clearTimeout(retryTimer);
      retryTimer = setTimeout(loadInterstitial, 60_000);
    });
  }
  interstitialLoaded = false;
  interstitial.load();
}

function present() {
  if (!interstitial) return;
  interstitialLoaded = false;
  useAds.setState({ showing: true });
  interstitial.show().catch(() => {
    useAds.setState({ showing: false });
    loadInterstitial();
  });
}

/**
 * À appeler à une pause naturelle (guide terminé, fiche du catalogue refermée), après la navigation.
 * Compte la pause et n'affiche la pub que si le rythme le permet.
 */
export function onNaturalPause() {
  if (!adsAllowed()) return;
  // Laisse l'écran précédent revenir avant de couvrir l'app.
  setTimeout(() => {
    const now = Date.now();
    const next = countPause(usePacing.getState().pacing, now);
    const canShow =
      useAds.getState().ready &&
      interstitialLoaded &&
      !useAds.getState().showing &&
      AppState.currentState === 'active' &&
      interstitialAllowed(next, now, sessionStart);
    usePacing.setState({ pacing: canShow ? markShown(next, now) : next });
    if (canShow) present();
  }, 450);
}

/* ---------- outils de dev ---------- */

/** Dev : affiche l'interstitiel de test sans attendre le rythme. */
export function debugShowInterstitial(): boolean {
  if (!__DEV__ || !interstitialLoaded) return false;
  present();
  return true;
}

/** Dev : efface le consentement enregistré ; le formulaire revient au prochain lancement. */
export function debugResetConsent() {
  if (!__DEV__) return;
  AdsConsent.reset();
  useAds.setState({ ready: false });
  started = false;
}
