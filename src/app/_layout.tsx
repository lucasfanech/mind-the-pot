import { Commissioner_400Regular } from '@expo-google-fonts/commissioner/400Regular';
import { Commissioner_500Medium } from '@expo-google-fonts/commissioner/500Medium';
import { Commissioner_600SemiBold } from '@expo-google-fonts/commissioner/600SemiBold';
import { Fraunces_600SemiBold } from '@expo-google-fonts/fraunces/600SemiBold';
import { RedHatMono_500Medium } from '@expo-google-fonts/red-hat-mono/500Medium';
import { useFonts } from 'expo-font';
import { useLocales } from 'expo-localization';
import * as Notifications from 'expo-notifications';
import { DarkTheme, DefaultTheme, router, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { initAds } from '@/ads/ads';
import { initBilling } from '@/billing/billing';
import { ToastHost } from '@/components/Toast';
import { resolveLang, setLang } from '@/i18n';
import { resolveHemisphere, setHemisphere } from '@/lib/hemisphere';
import { configureNotifications, rescheduleDaily } from '@/lib/notifications';
import { useStore } from '@/store/store';
import { useToday } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';

SplashScreen.preventAutoHideAsync();
configureNotifications();

/** Reprogramme la notification groupée à chaque changement de plantes ou de réglages. */
function NotificationSync() {
  const plants = useStore((s) => s.plants);
  const settings = useStore((s) => s.settings);
  const today = useToday();
  // Sortie d'hiver ou début de saison : les soins en pause reprennent au premier jour actif.
  useEffect(() => {
    useStore.getState().catchUp(today);
  }, [today]);
  useEffect(() => {
    const t = setTimeout(() => {
      rescheduleDaily(plants, settings).catch(() => {});
    }, 800);
    return () => clearTimeout(t);
  }, [plants, settings, today]);

  // Toucher la notification ouvre directement "Vérifie la terre" (2 taps max).
  const response = Notifications.useLastNotificationResponse();
  useEffect(() => {
    const url = response?.notification.request.content.data?.url;
    if (typeof url === 'string' && url !== '/') {
      setTimeout(() => router.push(url as never), 300);
    }
  }, [response]);
  return null;
}

/**
 * Publicités : consentement puis SDK, une fois l'accueil terminé (jamais pendant l'onboarding)
 * et seulement sans Mind the Pot+. Lancé après le premier affichage pour ne pas ralentir l'ouverture.
 */
function AdsBootstrap() {
  const onboarded = useStore((s) => s.settings.onboarded);
  const plus = useStore((s) => s.plusActive);
  useEffect(() => {
    if (!onboarded || plus) return;
    const t = setTimeout(() => {
      initAds().catch(() => {});
    }, 1500);
    return () => clearTimeout(t);
  }, [onboarded, plus]);
  return null;
}

/**
 * Abonnement Mind the Pot+ : relit le droit auprès de Google Play au démarrage, une fois le store
 * réhydraté (sinon la réhydratation écraserait le résultat), puis à chaque retour au premier plan.
 */
function BillingBootstrap() {
  useEffect(() => {
    initBilling().catch(() => {});
  }, []);
  return null;
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Fraunces_600SemiBold,
    Commissioner_400Regular,
    Commissioner_500Medium,
    Commissioner_600SemiBold,
    RedHatMono_500Medium,
  });
  const hydrated = useStore((s) => s.hydrated);
  const { c, dark } = useAppTheme();
  const ready = fontsLoaded && hydrated;

  // Langue : choix des réglages, sinon celle du téléphone (relue si elle change dans Android).
  // Fixée pendant le rendu, avant les écrans ; l'arbre est remonté à chaque changement (clé `lang`)
  // pour qu'aucun texte mémorisé ne reste dans l'ancienne langue.
  const languagePref = useStore((s) => s.settings.language);
  const locales = useLocales();
  const lang = resolveLang(languagePref, locales.map((l) => l.languageCode));
  setLang(lang);
  // Hémisphère (saisons, calendrier du potager) : choix des réglages, sinon la région du téléphone.
  // Même principe que la langue : fixé pendant le rendu, arbre remonté quand il change.
  const hemispherePref = useStore((s) => s.settings.hemisphere);
  const hemisphere = resolveHemisphere(hemispherePref, locales.map((l) => l.regionCode));
  setHemisphere(hemisphere);

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(c.surface).catch(() => {});
  }, [c.surface]);

  if (!ready) return null;

  const base = dark ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...base,
    colors: { ...base.colors, background: c.surface, card: c.surface, primary: c.primary, text: c.onSurface, border: c.outlineVariant },
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider value={navTheme}>
          <View key={`${lang}-${hemisphere}`} style={{ flex: 1, backgroundColor: c.surface }}>
            <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.surface }, animation: 'slide_from_right' }}>
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
              <Stack.Screen name="plante/[id]" />
              <Stack.Screen name="plante/edit" options={{ animation: 'slide_from_bottom' }} />
              <Stack.Screen name="verifier/[id]" options={{ animation: 'slide_from_bottom' }} />
              <Stack.Screen name="soin-passe" options={{ animation: 'slide_from_bottom' }} />
              <Stack.Screen name="plant-sitter" />
              <Stack.Screen name="plus" options={{ animation: 'slide_from_bottom' }} />
              <Stack.Screen name="gardien" />
              <Stack.Screen name="catalogue/index" />
              <Stack.Screen name="catalogue/[id]" />
              <Stack.Screen name="guides/index" />
              <Stack.Screen name="guides/[id]" options={{ animation: 'slide_from_bottom' }} />
            </Stack>
            <ToastHost />
          </View>
          {/* Remontée au changement de langue ou d'hémisphère : notifications reprogrammées, pauses recalées. */}
          <NotificationSync key={`notifications-${lang}-${hemisphere}`} />
          <AdsBootstrap />
          <BillingBootstrap />
          <StatusBar style={dark ? 'light' : 'dark'} />
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
