import Constants from 'expo-constants';
import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Alert, Linking, Pressable, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { ListGroup, PillToggle, Screen, Section, SectionHeader, Segmented, Stepper, ThemeToggle } from '@/components/ui';
import { formatTime } from '@/lib/dates';
import { requestPermission } from '@/lib/notifications';
import type { ThemeMode } from '@/lib/types';
import { ACCENT_NAMES, ACCENTS, paletteFor } from '@/theme/colors';
import { useStore } from '@/store/store';
import { useUi } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { spacing } from '@/theme/typography';

const pad = (n: number) => String(n).padStart(2, '0');

/** Pastilles de couleur d'accent : la couleur affichée suit le mode clair/sombre courant. */
function AccentPicker() {
  const accent = useStore((s) => s.settings.accent);
  const update = useStore((s) => s.updateSettings);
  const { c, dark } = useAppTheme();
  return (
    <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.md, gap: spacing.sm }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
        <Icon name="palette" size={20} color={c.primary} />
        <Txt variant="titleMd">Couleur d&apos;accent</Txt>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {ACCENT_NAMES.map((name) => {
          const selected = name === accent;
          const p = paletteFor(name, dark);
          return (
            <Pressable
              key={name}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={`Accent ${ACCENTS[name].label}`}
              onPress={() => update({ accent: name })}
              hitSlop={4}
              style={{ alignItems: 'center', gap: spacing.xs, minWidth: 52 }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  padding: 3,
                  borderWidth: 2,
                  borderColor: selected ? p.primary : 'transparent',
                }}>
                <View style={{ flex: 1, borderRadius: 20, backgroundColor: p.primary, alignItems: 'center', justifyContent: 'center' }}>
                  {selected ? <Icon name="check" size={18} color={p.onPrimary} /> : null}
                </View>
              </View>
              <Txt variant="labelSm" tint={selected ? c.onSurface : c.onSurfaceVariant}>
                {ACCENTS[name].label}
              </Txt>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function Row({ title, subtitle, right, icon, iconColor, onPress }: { title: string; subtitle?: string; right?: ReactNode; icon?: string; iconColor?: string; onPress?: () => void }) {
  const { c } = useAppTheme();
  const content = (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flex: 1 }}>
        {icon ? <Icon name={icon} size={20} color={iconColor ?? c.primary} /> : null}
        <View style={{ flex: 1 }}>
          <Txt variant="titleMd">{title}</Txt>
          {subtitle ? (
            <Txt variant="bodyMd" color="onSurfaceVariant">
              {subtitle}
            </Txt>
          ) : null}
        </View>
      </View>
      {right}
    </>
  );
  const style = { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const, padding: spacing.md, gap: spacing.sm };
  if (!onPress) return <View style={style}>{content}</View>;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [style, { backgroundColor: pressed ? c.surfaceContainerLow : 'transparent' }]}>
      {content}
    </Pressable>
  );
}

export default function SettingsScreen() {
  const settings = useStore((s) => s.settings);
  const update = useStore((s) => s.updateSettings);
  const loadSamples = useStore((s) => s.loadSamples);
  const resetAll = useStore((s) => s.resetAll);
  const plantCount = useStore((s) => s.plants.length);
  const showToast = useUi((s) => s.showToast);
  const { c } = useAppTheme();
  const [timeOpen, setTimeOpen] = useState(false);

  const toggleNotifications = async (on: boolean) => {
    if (!on) {
      update({ notificationsEnabled: false });
      return;
    }
    const granted = await requestPermission();
    update({ notificationsEnabled: granted });
    if (!granted) {
      Alert.alert('Notifications bloquées', 'Active les notifications de Mind the Pot dans les réglages Android pour recevoir le rappel du matin.', [
        { text: 'Plus tard', style: 'cancel' },
        { text: 'Ouvrir les réglages', onPress: () => Linking.openSettings() },
      ]);
    }
  };

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Txt variant="displayLg" accessibilityRole="header">
          Réglages
        </Txt>
        <ThemeToggle />
      </View>

      <Section>
        <SectionHeader title="Rappels calmes" small />
        <ListGroup>
          <View>
            <Row
              title="Notification groupée"
              subtitle={
                !settings.notificationsEnabled
                  ? 'Désactivée : rien ne sonne'
                  : settings.eveningReminder
                    ? '2 notifs par jour maximum : matin, et soir si besoin'
                    : '1 seule notif par jour maximum'
              }
              onPress={() => setTimeOpen(!timeOpen)}
              right={
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                  <Txt variant="monoMd" tint={settings.notificationsEnabled ? c.primary : c.onSurfaceVariant}>
                    {formatTime(settings.notifHour, settings.notifMinute)}
                  </Txt>
                  <PillToggle label="Notification groupée" value={settings.notificationsEnabled} onChange={toggleNotifications} />
                </View>
              }
            />
            {timeOpen ? (
              <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.md, gap: spacing.sm }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Txt variant="labelMd" color="onSurfaceVariant">
                    Heure
                  </Txt>
                  <Stepper label="Heure" value={settings.notifHour} min={5} max={22} format={(v) => `${pad(v)} h`} onChange={(v) => update({ notifHour: v })} />
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Txt variant="labelMd" color="onSurfaceVariant">
                    Minutes
                  </Txt>
                  <Stepper label="Minutes" value={settings.notifMinute} min={0} max={45} step={15} format={(v) => `${pad(v)} min`} onChange={(v) => update({ notifMinute: v })} />
                </View>
              </View>
            ) : null}
          </View>
          {settings.notificationsEnabled ? (
            <View>
              <Row
                title="Rappel du soir"
                subtitle="Seulement si un soin du jour reste à faire"
                icon="night"
                right={
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                    {settings.eveningReminder ? (
                      <Txt variant="monoMd" tint={c.primary}>
                        {formatTime(settings.eveningHour, 0)}
                      </Txt>
                    ) : null}
                    <PillToggle label="Rappel du soir" value={settings.eveningReminder} onChange={(v) => update({ eveningReminder: v })} />
                  </View>
                }
              />
              {settings.eveningReminder ? (
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.md, paddingBottom: spacing.md }}>
                  <Txt variant="labelMd" color="onSurfaceVariant">
                    Heure du soir
                  </Txt>
                  <Stepper label="Heure du rappel du soir" value={settings.eveningHour} min={16} max={22} format={(v) => `${pad(v)} h`} onChange={(v) => update({ eveningHour: v })} />
                </View>
              ) : null}
            </View>
          ) : null}
          <Row
            title="Ajustement saisonnier"
            subtitle="Allonge les intervalles en hiver (+30 %), les raccourcit un peu l'été et met l'engrais en pause"
            right={<PillToggle label="Ajustement saisonnier" value={settings.seasonalAdjust} onChange={(v) => update({ seasonalAdjust: v })} />}
          />
        </ListGroup>
      </Section>

      <Section>
        <SectionHeader title="Apparence" small />
        <ListGroup>
          <Row
            title="Thème"
            icon="theme"
            right={
              <Segmented<ThemeMode>
                value={settings.themeMode}
                onChange={(v) => update({ themeMode: v })}
                options={[
                  { value: 'system', label: 'Auto' },
                  { value: 'light', label: 'Clair' },
                  { value: 'dark', label: 'Sombre' },
                ]}
              />
            }
          />
          <View style={{ paddingTop: spacing.md }}>
            <AccentPicker />
          </View>
        </ListGroup>
      </Section>

      <Section>
        <SectionHeader title="Partage & foyer" small />
        <ListGroup>
          <Row
            title="Mode Plant-Sitter"
            subtitle="Lien protégé par PIN, sans compte"
            icon="share"
            onPress={() => router.push('/plant-sitter')}
            right={<Icon name="chevron_right" size={20} color={c.onSurfaceVariant} />}
          />
          <Row
            title="Foyer partagé & Mind the Pot+"
            subtitle="Synchroniser couple ou colocataires"
            icon="group"
            iconColor={c.accent}
            onPress={() => router.push('/plus')}
            right={<Icon name="chevron_right" size={20} color={c.onSurfaceVariant} />}
          />
        </ListGroup>
      </Section>

      <Section>
        <SectionHeader title="Données" small />
        <ListGroup>
          <Row
            title="Ajouter des plantes d'exemple"
            subtitle="Pour découvrir l'app avec un foyer type"
            icon="sparkle"
            onPress={() => {
              loadSamples();
              showToast("Plantes d'exemple ajoutées");
            }}
          />
          <Row
            title="Tout effacer"
            subtitle={`${plantCount} plante${plantCount > 1 ? 's' : ''} · stockées uniquement sur ce téléphone`}
            icon="delete"
            iconColor={c.error}
            onPress={() =>
              Alert.alert('Tout effacer ?', 'Toutes tes plantes, rappels et historiques seront supprimés de ce téléphone. Impossible de revenir en arrière.', [
                { text: 'Annuler', style: 'cancel' },
                { text: 'Tout effacer', style: 'destructive', onPress: resetAll },
              ])
            }
          />
        </ListGroup>
      </Section>

      <Txt variant="labelSm" color="onSurfaceVariant" center>
        Mind the Pot {Constants.expoConfig?.version ?? ''} · gratuit pour la vie des plantes
      </Txt>
    </Screen>
  );
}
