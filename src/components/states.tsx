import { router } from 'expo-router';
import { View } from 'react-native';

import { formatTime } from '@/lib/dates';
import { useStore } from '@/store/store';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

import { Icon } from './Icon';
import { Txt } from './Txt';
import { Button, Card } from './ui';

/** États de la maquette 12 : célébration, vide. */
export function Celebration() {
  const { c } = useAppTheme();
  const { notifHour, notifMinute } = useStore((s) => s.settings);
  return (
    <View style={{ borderRadius: radius.xxl, backgroundColor: c.statusDoneContainer, padding: spacing.lg, alignItems: 'center', gap: spacing.sm }}>
      <Icon name="spa" size={36} color={c.onStatusDoneContainer} filled />
      <Txt variant="headlineMd" tint={c.onStatusDoneContainer} center>
        Tout le monde a bu à sa soif
      </Txt>
      <Txt variant="bodyMd" tint={c.onStatusDoneContainer} center>
        Plus rien à vérifier aujourd&apos;hui. Profite de ta journée, on se retrouve demain à {formatTime(notifHour, notifMinute)}.
      </Txt>
    </View>
  );
}

export function EmptyPlants() {
  const { c } = useAppTheme();
  const loadSamples = useStore((s) => s.loadSamples);
  return (
    <Card variant="low" radiusSize="xxl" style={{ alignItems: 'center', borderWidth: 1, borderColor: c.outlineVariant }} gap={spacing.sm}>
      <Icon name="potted_plant" size={32} color={c.primary} />
      <Txt variant="titleLg" center>
        Ton rebord de fenêtre est prêt
      </Txt>
      <Txt variant="bodyMd" color="onSurfaceVariant" center>
        Ajoute ta première plante en 15 secondes pour démarrer un rythme sur mesure.
      </Txt>
      <View style={{ gap: spacing.sm, marginTop: spacing.xs, alignSelf: 'stretch' }}>
        <Button label="Ajouter une plante" size="md" onPress={() => router.push('/plante/edit')} />
        <Button label="Explorer avec des exemples" size="md" variant="ghost" onPress={loadSamples} />
      </View>
    </Card>
  );
}
