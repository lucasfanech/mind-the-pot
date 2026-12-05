import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { PlantAvatar } from '@/components/PlantAvatar';
import { Txt } from '@/components/Txt';
import { Button, Card, Screen, ThemeToggle } from '@/components/ui';
import { formatTime } from '@/lib/dates';
import { requestPermission } from '@/lib/notifications';
import { useStore } from '@/store/store';
import { alpha } from '@/theme/colors';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

function Steps({ current }: { current: 1 | 2 | 3 }) {
  const { c } = useAppTheme();
  return (
    <View accessibilityLabel={`Étape ${current} sur 3`} style={{ flexDirection: 'row', gap: spacing.xs }}>
      {[1, 2, 3].map((i) => (
        <View key={i} style={{ width: i === current ? 24 : 8, height: 6, borderRadius: 3, backgroundColor: i <= current ? c.primary : c.outlineVariant }} />
      ))}
    </View>
  );
}

export default function OnboardingScreen() {
  const { step } = useLocalSearchParams<{ step?: string }>();
  const update = useStore((s) => s.updateSettings);
  const loadSamples = useStore((s) => s.loadSamples);
  const settings = useStore((s) => s.settings);
  const plantCount = useStore((s) => s.plants.length);
  const { c, dark } = useAppTheme();

  const finish = () => {
    update({ onboarded: true });
    router.replace('/');
  };

  const header = (current: 1 | 2 | 3) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <Steps current={current} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
        <ThemeToggle size={36} />
        <Pressable accessibilityRole="button" onPress={finish} hitSlop={8} style={{ paddingHorizontal: spacing.sm, paddingVertical: spacing.xs }}>
          <Txt variant="labelLg" color="onSurfaceVariant">
            Passer
          </Txt>
        </Pressable>
      </View>
    </View>
  );

  if (step === '3') {
    return (
      <Screen scroll={false} contentContainerStyle={{ justifyContent: 'space-between' }}>
        {header(3)}
        <View style={{ gap: spacing.xl }}>
          <View style={{ borderRadius: radius.xl, backgroundColor: c.surfaceContainerLow, borderWidth: 1, borderColor: alpha(c.outlineVariant, dark ? 1 : 0.6), padding: spacing.md, flexDirection: 'row', gap: spacing.md }}>
            <Image source={require('@/assets/images/icon.png')} style={{ width: 36, height: 36, borderRadius: radius.sm }} />
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Txt variant="labelLg">Mind the Pot · {formatTime(settings.notifHour, settings.notifMinute)}</Txt>
                <Txt variant="labelSm" color="onSurfaceVariant">
                  Maintenant
                </Txt>
              </View>
              <Txt variant="bodyMd" color="onSurfaceVariant">
                Bonjour ! {plantCount > 2 ? '3 plantes aimeraient que tu jettes un œil à leur terre' : 'Ta plante aimerait que tu jettes un œil à sa terre'} aujourd&apos;hui.
              </Txt>
            </View>
          </View>
          <View style={{ gap: spacing.sm }}>
            <Txt variant="displayLg">Une seule notification, le matin.</Txt>
            <Txt variant="bodyLg" color="onSurfaceVariant">
              Mind the Pot regroupe tout ce qui arrive à échéance dans un seul rappel à {formatTime(settings.notifHour, settings.notifMinute)}. Pas
              d&apos;alerte par plante, jamais d&apos;« URGENT ». L&apos;heure se change dans les réglages.
            </Txt>
          </View>
        </View>
        <View style={{ gap: spacing.sm, paddingTop: spacing.md }}>
          <Button
            label="Activer le rappel du matin"
            icon="notifications"
            onPress={async () => {
              const granted = await requestPermission();
              update({ notificationsEnabled: granted });
              finish();
            }}
          />
          <Button label="Plus tard" variant="secondary" size="md" onPress={finish} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen gap={spacing.xl}>
      {header(1)}
      <View style={{ gap: spacing.xl }}>
        <Card variant="low" radiusSize="xxl" gap={spacing.md} style={{ borderWidth: 1, borderColor: alpha(c.outlineVariant, dark ? 1 : 0.5) }}>
          <PlantAvatar seed="monstera-hero-0" width="100%" height={224} rounded={radius.xl} />
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.xs }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
              <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: c.statusTodoContainer, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="water_drop" size={18} color={c.onStatusTodoContainer} />
              </View>
              <View>
                <Txt variant="labelLg">Vérifie la terre</Txt>
                <Txt variant="labelMd" color="onSurfaceVariant">
                  Plutôt qu&apos;un ordre rigide
                </Txt>
              </View>
            </View>
            <Txt variant="monoMd" color="primary">
              +3 j
            </Txt>
          </View>
        </Card>

        <View style={{ gap: spacing.sm }}>
          <Txt variant="displayLg">Un rythme calme qui apprend de tes plantes.</Txt>
          <Txt variant="bodyLg" color="onSurfaceVariant">
            Si la terre est encore humide, reporte d&apos;un geste : Mind the Pot ajuste automatiquement le prochain rappel. Zéro culpabilité, une seule notif par jour.
          </Txt>
        </View>

        <Card padding={spacing.md} style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image source={require('@/assets/images/icon.png')} style={{ width: 40, height: 40, borderRadius: radius.lg }} />
          <View style={{ flex: 1 }}>
            <Txt variant="titleMd">Gratuit pour la vie des plantes</Txt>
            <Txt variant="bodyMd" color="onSurfaceVariant">
              Plantes illimitées · Aucun compte requis
            </Txt>
          </View>
        </Card>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Button label="Ajouter ma première plante" icon="potted_plant" onPress={() => router.push({ pathname: '/plante/edit', params: { onboarding: '1' } })} />
        <Button
          label="Explorer avec des exemples"
          variant="secondary"
          size="md"
          onPress={() => {
            if (plantCount === 0) loadSamples();
            router.replace({ pathname: '/onboarding', params: { step: '3' } });
          }}
        />
      </View>
    </Screen>
  );
}
