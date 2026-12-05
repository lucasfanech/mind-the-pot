import { useEffect, useState } from 'react';
import { Animated, Easing, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useUi } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { motion, radius, spacing } from '@/theme/typography';

import { Txt } from './Txt';

const DURATION = 4500;

/** Toast d'annulation ("Soin enregistré · Annuler"), au-dessus de la barre d'onglets. */
export function ToastHost() {
  const toast = useUi((s) => s.toast);
  const hide = useUi((s) => s.hideToast);
  const { c } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [anim] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!toast) return;
    anim.setValue(0);
    Animated.timing(anim, {
      toValue: 1,
      duration: motion.surfaceEnter,
      easing: Easing.bezier(0.2, 0, 0, 1),
      useNativeDriver: true,
    }).start();
    const t = setTimeout(() => {
      Animated.timing(anim, {
        toValue: 0,
        duration: motion.surfaceExit,
        easing: Easing.bezier(0.3, 0, 1, 1),
        useNativeDriver: true,
      }).start(() => hide());
    }, DURATION);
    return () => clearTimeout(t);
  }, [toast, anim, hide]);

  if (!toast) return null;

  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: insets.bottom + 76, alignItems: 'center' }}>
      <Animated.View
        accessibilityLiveRegion="polite"
        style={{
          opacity: anim,
          transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }],
          maxWidth: 360,
          width: '90%',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: spacing.md,
          paddingHorizontal: spacing.lg + 4,
          paddingVertical: spacing.md,
          borderRadius: radius.full,
          backgroundColor: c.inverseSurface,
          elevation: 4,
        }}>
        <Txt variant="bodyMd" tint={c.inverseOnSurface} style={{ flex: 1 }}>
          {toast.message}
        </Txt>
        {toast.actionLabel ? (
          <Pressable
            accessibilityRole="button"
            hitSlop={10}
            onPress={() => {
              toast.onAction?.();
              hide();
            }}>
            <Txt variant="labelLg" tint={c.inversePrimary}>
              {toast.actionLabel}
            </Txt>
          </Pressable>
        ) : null}
      </Animated.View>
    </View>
  );
}
