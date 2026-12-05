import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';

import { TabBar } from '@/components/TabBar';
import { useStore } from '@/store/store';
import { useAppTheme } from '@/theme/theme';

export default function TabsLayout() {
  const onboarded = useStore((s) => s.settings.onboarded);
  const { c } = useAppTheme();
  if (!onboarded) return <Redirect href="/onboarding" />;
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: c.surface }, animation: 'fade' }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="plantes" />
      <Tabs.Screen name="calendrier" />
      <Tabs.Screen name="suivi" />
      <Tabs.Screen name="reglages" />
    </Tabs>
  );
}
