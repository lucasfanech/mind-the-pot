import { Commissioner_400Regular } from '@expo-google-fonts/commissioner/400Regular';
import { Commissioner_500Medium } from '@expo-google-fonts/commissioner/500Medium';
import { Commissioner_600SemiBold } from '@expo-google-fonts/commissioner/600SemiBold';
import { Fraunces_600SemiBold } from '@expo-google-fonts/fraunces/600SemiBold';
import { RedHatMono_500Medium } from '@expo-google-fonts/red-hat-mono/500Medium';
import { useFonts } from 'expo-font';
import * as Notifications from 'expo-notifications';
import { DarkTheme, DefaultTheme, router, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useEffect } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ToastHost } from '@/components/Toast';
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
          <View style={{ flex: 1, backgroundColor: c.surface }}>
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
          <NotificationSync />
          <StatusBar style={dark ? 'light' : 'dark'} />
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
