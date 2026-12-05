// Abonnement Mind the Pot+ par Google Play Billing (expo-iap), sans serveur ni compte.
//
// Source de vérité : la liste des achats que Google Play renvoie à l'app. Play n'y garde que les
// abonnements en vigueur (essai, période payée, délai de grâce) ; un abonnement expiré, remboursé,
// révoqué ou suspendu pour défaut de paiement en sort. Le droit est donc relu :
// - au démarrage (après la réhydratation du store) ;
// - à chaque retour de l'app au premier plan (fin d'essai, renouvellement, remboursement, résiliation) ;
// - après un achat et sur « Restaurer mes achats ».
// Le dernier droit connu est gardé dans le store : un abonné hors ligne ne voit pas de pub au démarrage.
import { AppState, Linking } from 'react-native';
import {
  deepLinkToSubscriptions,
  ErrorCode,
  fetchProducts,
  finishTransaction,
  getAvailablePurchases,
  initConnection,
  purchaseErrorListener,
  purchaseUpdatedListener,
  requestPurchase,
  restorePurchases,
  type ExpoPurchaseError,
  type Purchase,
} from 'expo-iap';
import { create } from 'zustand';

import { ANDROID_PACKAGE, isPlusEntitled, needsAcknowledgement, pickPlusOffer, PLUS_PRODUCT_ID, type PlusOffer } from '@/billing/plus';
import { tr } from '@/i18n';
import { useStore } from '@/store/store';
import { useUi } from '@/store/ui';

type BillingStatus = 'idle' | 'connecting' | 'ready' | 'unavailable';

interface BillingState {
  /** Connexion à Google Play Billing. `unavailable` : pas de Play Store ou service injoignable. */
  status: BillingStatus;
  /** Offre à vendre ; null tant qu'elle n'est pas chargée ou si le produit n'existe pas dans la Play Console. */
  offer: PlusOffer | null;
  /** Chargement de l'offre en cours. */
  loadingOffer: boolean;
  /** Fenêtre d'achat Google Play ouverte. */
  purchasing: boolean;
  /** Paiement en attente de validation (espèces, virement…) : Plus s'activera tout seul ensuite. */
  pending: boolean;
  restoring: boolean;
}

export const useBilling = create<BillingState>(() => ({
  status: 'idle',
  offer: null,
  loadingOffer: false,
  purchasing: false,
  pending: false,
  restoring: false,
}));

const toast = (message: string) => useUi.getState().showToast(message);

/** Google Play peut mettre 30 s à répondre « indisponible » (pas de compte, service bloqué) : on n'attend pas autant. */
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Google Play ne répond pas')), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

let listening = false;
let connecting: Promise<boolean> | null = null;
/** Incrémenté à chaque achat accordé : une relecture lancée avant ne doit pas l'annuler. */
let grantSeq = 0;

/** À appeler une fois le store réhydraté. Connecte Google Play et relit le droit à Mind the Pot+. */
export function initBilling(): Promise<boolean> {
  if (!listening) {
    listening = true;
    purchaseUpdatedListener((purchase) => {
      onPurchase(purchase).catch(() => {});
    });
    purchaseErrorListener(onPurchaseError);
    AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      const { status } = useBilling.getState();
      if (status === 'ready') refreshEntitlement().catch(() => {});
      else if (status === 'unavailable') connect().catch(() => {});
    });
  }
  return connect();
}

function connect(): Promise<boolean> {
  if (useBilling.getState().status === 'ready') return Promise.resolve(true);
  if (connecting) return connecting;
  useBilling.setState({ status: 'connecting' });
  connecting = (async () => {
    let ok = false;
    try {
      ok = await initConnection();
    } catch {
      ok = false;
    }
    connecting = null;
    if (!ok) {
      useBilling.setState({ status: 'unavailable' });
      return false;
    }
    useBilling.setState({ status: 'ready' });
    await Promise.all([refreshEntitlement(), loadOffer()]);
    return true;
  })();
  return connecting;
}

/**
 * Relit les achats auprès de Google Play, confirme ceux qui ne l'ont pas encore été et met à jour
 * `plusActive`. Renvoie le droit constaté, ou null si Google Play n'a pas répondu (droit inchangé).
 */
export async function refreshEntitlement(): Promise<boolean | null> {
  if (useBilling.getState().status !== 'ready') return null;
  const seq = grantSeq;
  let purchases: Purchase[];
  try {
    purchases = await withTimeout(getAvailablePurchases(), 20_000);
  } catch {
    return null;
  }
  // Achat fait pendant que l'app était fermée : sans confirmation, Google le rembourse au bout de 3 jours.
  await Promise.all(purchases.filter(needsAcknowledgement).map(acknowledge));
  const entitled = isPlusEntitled(purchases);
  if (seq !== grantSeq) return true;
  useStore.getState().setPlusEntitlement(entitled);
  const stillPending = purchases.some((p) => p.productId === PLUS_PRODUCT_ID && p.purchaseState === 'pending');
  useBilling.setState({ pending: !entitled && stillPending });
  return entitled;
}

let offerLoad: Promise<PlusOffer | null> | null = null;

/** Charge l'offre (prix et essai dans la devise du compte Google). À rappeler à l'ouverture du paywall. */
export function loadOffer(): Promise<PlusOffer | null> {
  if (useBilling.getState().status !== 'ready') return Promise.resolve(null);
  offerLoad ??= fetchOffer().finally(() => {
    offerLoad = null;
  });
  return offerLoad;
}

async function fetchOffer(): Promise<PlusOffer | null> {
  useBilling.setState({ loadingOffer: true });
  let offer: PlusOffer | null = null;
  try {
    const products = (await withTimeout(fetchProducts({ skus: [PLUS_PRODUCT_ID], type: 'subs' }), 12_000)) ?? [];
    for (const p of products) {
      if (p.id === PLUS_PRODUCT_ID && p.type === 'subs' && p.platform === 'android') {
        offer = pickPlusOffer(p.subscriptionOffers);
      }
    }
  } catch {
    offer = null;
  }
  useBilling.setState({ offer, loadingOffer: false });
  return offer;
}

async function acknowledge(purchase: Purchase) {
  try {
    await finishTransaction({ purchase, isConsumable: false });
  } catch {
    // Nouvel essai à la prochaine relecture (démarrage ou retour au premier plan).
  }
}

async function onPurchase(purchase: Purchase) {
  if (purchase.productId !== PLUS_PRODUCT_ID) return;
  if (purchase.purchaseState === 'pending') {
    useBilling.setState({ purchasing: false, pending: true });
    toast(tr().plus.toastPending);
    return;
  }
  if (purchase.purchaseState !== 'purchased') {
    useBilling.setState({ purchasing: false });
    return;
  }
  grantSeq += 1;
  const wasEntitled = useStore.getState().plusEntitled;
  useStore.getState().setPlusEntitlement(true);
  useBilling.setState({ purchasing: false, pending: false });
  if (needsAcknowledgement(purchase)) await acknowledge(purchase);
  if (!wasEntitled) toast(tr().plus.toastWelcome);
}

let lastError = { code: '', at: 0 };

function onPurchaseError(error: ExpoPurchaseError) {
  useBilling.setState({ purchasing: false });
  // La même erreur peut arriver par l'écouteur et par le rejet de requestPurchase.
  const now = Date.now();
  const code = error.code ?? '';
  if (code === lastError.code && now - lastError.at < 2000) return;
  lastError = { code, at: now };
  switch (code) {
    case ErrorCode.UserCancelled:
      return;
    case ErrorCode.AlreadyOwned:
      restorePlus()
        .then((r) => {
          if (r === 'restored') toast(tr().plus.toastAlreadyActive);
        })
        .catch(() => {});
      return;
    case ErrorCode.NetworkError:
    case ErrorCode.ServiceError:
    case ErrorCode.ConnectionClosed:
      toast(tr().plus.errorNetwork);
      return;
    case ErrorCode.ItemUnavailable:
    case ErrorCode.SkuNotFound:
      toast(tr().plus.unavailable);
      return;
    case ErrorCode.BillingUnavailable:
    case ErrorCode.IapNotAvailable:
      toast(tr().plus.errorBillingUnavailable);
      return;
    default:
      toast(tr().plus.errorFailed);
  }
}

function isPurchaseError(e: unknown): e is ExpoPurchaseError {
  return typeof e === 'object' && e !== null && typeof (e as ExpoPurchaseError).code === 'string';
}

/** Ouvre la fenêtre d'achat Google Play (essai de 14 jours si le compte y a droit). Résultat par l'écouteur. */
export async function purchasePlus() {
  if (useBilling.getState().purchasing) return;
  if (!(await connect())) {
    toast(tr().plus.errorBillingUnavailable);
    return;
  }
  const offer = useBilling.getState().offer ?? (await loadOffer());
  if (!offer) {
    toast(tr().plus.unavailable);
    return;
  }
  useBilling.setState({ purchasing: true });
  try {
    await requestPurchase({
      type: 'subs',
      request: {
        google: {
          skus: [PLUS_PRODUCT_ID],
          subscriptionOffers: [{ sku: PLUS_PRODUCT_ID, offerToken: offer.offerToken }],
        },
      },
    });
  } catch (e) {
    if (isPurchaseError(e)) onPurchaseError(e);
    else {
      useBilling.setState({ purchasing: false });
      toast(tr().plus.errorFailed);
    }
  }
}

/** « Restaurer mes achats » : relit les abonnements du compte Google connecté au Play Store. */
export async function restorePlus(): Promise<'restored' | 'none' | 'unavailable'> {
  useBilling.setState({ restoring: true });
  try {
    if (!(await connect())) return 'unavailable';
    try {
      await withTimeout(restorePurchases(), 15_000);
    } catch {
      // La relecture ci-dessous tranche.
    }
    const entitled = await refreshEntitlement();
    if (entitled === null) return 'unavailable';
    return entitled ? 'restored' : 'none';
  } finally {
    useBilling.setState({ restoring: false });
  }
}

/** Gestion de l'abonnement dans Google Play (résiliation, moyen de paiement). */
export async function openSubscriptionManagement() {
  try {
    await deepLinkToSubscriptions({ skuAndroid: PLUS_PRODUCT_ID, packageNameAndroid: ANDROID_PACKAGE });
  } catch {
    await Linking.openURL(
      `https://play.google.com/store/account/subscriptions?sku=${PLUS_PRODUCT_ID}&package=${ANDROID_PACKAGE}`,
    ).catch(() => {});
  }
}
