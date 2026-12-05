import * as Haptics from 'expo-haptics';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Button, RoundButton, Screen, ThemeToggle, TopBar } from '@/components/ui';
import { guideById } from '@/lib/guides';
import { useStore } from '@/store/store';
import { useUi } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

/** Guide pas à pas : une étape par écran, avec la progression en haut. */
export default function GuideScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const guide = guideById(id);
  const markGuideDone = useStore((s) => s.markGuideDone);
  const showToast = useUi((s) => s.showToast);
  const { c } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(0);
  const [overview, setOverview] = useState(false);

  if (!guide) {
    return (
      <Screen>
        <TopBar left={<RoundButton icon="arrow_back" label="Retour" onPress={() => router.back()} />} />
        <Txt variant="bodyLg" color="onSurfaceVariant">
          Ce guide n&apos;existe pas.
        </Txt>
      </Screen>
    );
  }

  const total = guide.steps.length;
  const last = step === total - 1;
  const current = guide.steps[step];

  const finish = () => {
    markGuideDone(guide.id);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    showToast(`Guide terminé : ${guide.title}`);
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.surface }}>
      <Screen gap={spacing.lg} bottomSpace={spacing.lg}>
        <TopBar left={<RoundButton icon="close" label="Fermer le guide" onPress={() => router.back()} />} right={<ThemeToggle />} />

        <View style={{ gap: spacing.sm }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c.surfaceVariant, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={guide.icon} size={20} color={c.primary} />
            </View>
            <Txt variant="labelMd" color="onSurfaceVariant">
              {total} étapes · {guide.minutes} min
            </Txt>
          </View>
          <Txt variant="headlineLg" accessibilityRole="header">
            {guide.title}
          </Txt>
          <Txt variant="bodyMd" color="onSurfaceVariant">
            {guide.summary}
          </Txt>
        </View>

        {overview ? (
          <View style={{ gap: spacing.md }}>
            {guide.steps.map((s, i) => (
              <Pressable
                key={s.title}
                accessibilityRole="button"
                onPress={() => {
                  setStep(i);
                  setOverview(false);
                }}
                style={{ flexDirection: 'row', gap: spacing.md }}>
                <StepNumber n={i + 1} active={i === step} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Txt variant="titleMd">{s.title}</Txt>
                  <Txt variant="bodyMd" color="onSurfaceVariant">
                    {s.text}
                  </Txt>
                </View>
              </Pressable>
            ))}
          </View>
        ) : (
          <View style={{ gap: spacing.lg }}>
            <View style={{ flexDirection: 'row', gap: 4 }} accessibilityLabel={`Étape ${step + 1} sur ${total}`}>
              {guide.steps.map((s, i) => (
                <View key={s.title} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: i <= step ? c.primary : c.surfaceContainerHigh }} />
              ))}
            </View>
            <View style={{ borderRadius: radius.xxl, backgroundColor: c.surfaceContainerLow, padding: spacing.xl, gap: spacing.md, minHeight: 240 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                <StepNumber n={step + 1} active />
                <Txt variant="labelMd" color="onSurfaceVariant">
                  Étape {step + 1} sur {total}
                </Txt>
              </View>
              <Txt variant="headlineMd">{current.title}</Txt>
              <Txt variant="bodyLg">{current.text}</Txt>
            </View>
          </View>
        )}

        <Button label={overview ? 'Revenir étape par étape' : 'Voir toutes les étapes'} icon="list" variant="ghost" size="sm" onPress={() => setOverview(!overview)} />
      </Screen>

      {!overview ? (
        <View style={{ flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.page, paddingTop: spacing.md, paddingBottom: insets.bottom + spacing.md }}>
          <Button label="Précédent" variant="secondary" size="md" disabled={step === 0} onPress={() => setStep(step - 1)} style={{ flex: 1 }} />
          <Button
            label={last ? "C'est fait" : 'Suivant'}
            icon={last ? 'check' : 'arrow_forward'}
            size="md"
            onPress={last ? finish : () => setStep(step + 1)}
            style={{ flex: 1 }}
          />
        </View>
      ) : null}
    </View>
  );
}

function StepNumber({ n, active }: { n: number; active?: boolean }) {
  const { c } = useAppTheme();
  return (
    <View
      style={{
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: active ? c.primary : c.surfaceContainer,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Txt variant="labelLg" tint={active ? c.onPrimary : c.onSurfaceVariant} tabular>
        {n}
      </Txt>
    </View>
  );
}
