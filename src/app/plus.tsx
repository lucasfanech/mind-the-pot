import { router } from 'expo-router';
import { Alert, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Button, Card, RoundButton, Screen, ThemeToggle, TopBar } from '@/components/ui';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

const FEATURES = [
  { icon: 'photo_camera', label: 'Identification par photo' },
  { icon: 'healing', label: 'Diagnostic des maladies' },
  { icon: 'wb_sunny', label: 'Luxmètre intégré' },
  { icon: 'group', label: 'Partage du foyer en temps réel' },
];

/** Paywall discret (maquette 11) : tout l'essentiel reste gratuit. */
export default function PlusScreen() {
  const { c } = useAppTheme();
  return (
    <Screen scroll={false} gap={spacing.lg} contentContainerStyle={{ justifyContent: 'space-between' }}>
      <TopBar left={<RoundButton icon="close" label="Fermer" onPress={() => router.back()} />} right={<ThemeToggle />} />
      <View style={{ gap: spacing.lg }}>
        <View style={{ gap: spacing.xs }}>
          <Txt variant="labelMd" color="primary">
            Mind the Pot+
          </Txt>
          <Txt variant="headlineLg">Tout pour garder tes plantes en vie reste gratuit.</Txt>
          <Txt variant="bodyMd" color="onSurfaceVariant">
            Pas de limite artificielle de plantes ni de rappels bloqués. Mind the Pot+ financera le développement avec 4 outils avancés.
          </Txt>
        </View>
        <View style={{ borderRadius: radius.xxl, backgroundColor: c.statusDoneContainer, padding: spacing.md, gap: spacing.xs }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
            <Icon name="check_circle" size={18} color={c.onStatusDoneContainer} />
            <Txt variant="titleMd" tint={c.onStatusDoneContainer}>
              Gratuit pour toujours
            </Txt>
          </View>
          <Txt variant="bodyMd" tint={c.onStatusDoneContainer}>
            Plantes illimitées · Tous les soins · Calendrier adaptatif · Historique · Mode plant-sitter
          </Txt>
        </View>
        <Card radiusSize="xxl" padding={spacing.md} gap={spacing.sm}>
          <Txt variant="titleMd">Inclus dans Mind the Pot+</Txt>
          {FEATURES.map((f) => (
            <View key={f.label} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
              <Icon name={f.icon} size={18} color={c.primary} />
              <Txt variant="bodyMd">{f.label}</Txt>
            </View>
          ))}
        </Card>
      </View>
      <View style={{ gap: spacing.sm }}>
        <Button
          label="Essayer 14 jours · puis 24 € / an"
          onPress={() =>
            Alert.alert('Bientôt disponible', "Mind the Pot+ arrive prochainement. En attendant, toutes les fonctions de soin sont déjà gratuites.")
          }
        />
        <Button label="Continuer avec la version gratuite" variant="ghost" size="md" onPress={() => router.back()} />
      </View>
    </Screen>
  );
}
