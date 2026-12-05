import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { tr, type Dict } from '@/i18n';
import { alpha } from '@/theme/colors';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

import { Icon } from './Icon';
import { Txt } from './Txt';

const TABS: Record<string, { icon: string }> = {
  index: { icon: 'today' },
  plantes: { icon: 'potted_plant' },
  calendrier: { icon: 'calendar_month' },
  suivi: { icon: 'insights' },
  reglages: { icon: 'tune' },
};

const tabLabel = (name: string) => tr().common.tabs[name as keyof Dict['common']['tabs']] ?? name;

/** Barre d'onglets persistante, dans la zone du pouce (maquettes 02, 04, 07, 09). */
export function TabBar({ state, navigateToTab }: BottomTabBarProps) {
  const { c, dark } = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <View
      accessibilityRole="tablist"
      style={{
        flexDirection: 'row',
        gap: spacing.xs,
        paddingHorizontal: spacing.sm,
        paddingTop: spacing.xs,
        paddingBottom: Math.max(insets.bottom, spacing.xs),
        backgroundColor: dark ? c.surfaceContainerLow : c.surfaceContainerLowest,
        borderTopWidth: 1,
        borderTopColor: dark ? c.outlineVariant : alpha(c.outlineVariant, 0.6),
      }}>
      {state.routes.map((route, index) => {
        const tab = TABS[route.name];
        if (!tab) return null;
        const focused = state.index === index;
        const color = focused ? c.primary : c.onSurfaceVariant;
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={tabLabel(route.name)}
            onPress={() => {
              if (!focused) navigateToTab(route.key);
            }}
            style={({ pressed }) => ({
              flex: 1,
              minHeight: 52,
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              borderRadius: radius.lg,
              opacity: pressed ? 0.75 : 1,
            })}>
            <Icon name={tab.icon} size={22} color={color} filled={focused} />
            <Txt variant="labelSm" tint={color}>
              {tabLabel(route.name)}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}
