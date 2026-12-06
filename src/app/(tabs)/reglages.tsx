import Constants from 'expo-constants';
import { useLocales } from 'expo-localization';
import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Alert, Linking, Pressable, View } from 'react-native';

import { debugResetConsent, debugShowInterstitial, showPrivacyOptions, useAds } from '@/ads/ads';
import { openSubscriptionManagement } from '@/billing/billing';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { ListGroup, PillToggle, Screen, Section, SectionHeader, Segmented, Stepper, ThemeToggle } from '@/components/ui';
import { LANG_NAMES, LANGS, resolveLang, tr, type LangPref } from '@/i18n';
import { formatTime } from '@/lib/dates';
import { getHemisphere, type HemispherePref } from '@/lib/hemisphere';
import { PRIVACY_POLICY_URL } from '@/lib/legal';
import { requestPermission } from '@/lib/notifications';
import type { ThemeMode } from '@/lib/types';
import { ACCENT_NAMES, paletteFor } from '@/theme/colors';
import { useStore } from '@/store/store';
import { useUi } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

const pad = (n: number) => String(n).padStart(2, '0');

/** Pastilles de couleur d'accent : la couleur affichée suit le mode clair/sombre courant. */
function AccentPicker() {
  const t = tr().settings.appearance;
  const accent = useStore((s) => s.settings.accent);
  const update = useStore((s) => s.updateSettings);
  const { c, dark } = useAppTheme();
  return (
    <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.md, gap: spacing.sm }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
        <Icon name="palette" size={20} color={c.primary} />
        <Txt variant="titleMd">{t.accent}</Txt>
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
              accessibilityLabel={t.accentA11y(t.accents[name])}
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
                {t.accents[name]}
              </Txt>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const LANG_OPTIONS: readonly LangPref[] = ['system', ...LANGS];

/**
 * Langue de l'interface : celle du téléphone, ou l'une des six langues, chacune écrite dans sa propre langue.
 * La racine remonte l'arbre quand la langue change : tout l'écran se réaffiche dans la nouvelle langue.
 */
function LanguagePicker() {
  const t = tr().settings.appearance;
  const language = useStore((s) => s.settings.language);
  const update = useStore((s) => s.updateSettings);
  const locales = useLocales();
  const { c } = useAppTheme();
  const [open, setOpen] = useState(false);
  // Langue que donnerait l'option « téléphone » (la langue courante quand elle est choisie).
  const phoneLang = resolveLang('system', locales.map((l) => l.languageCode));
  const label = (pref: LangPref) => (pref === 'system' ? t.languageSystem(LANG_NAMES[phoneLang]) : LANG_NAMES[pref]);
  return (
    <View>
      <Row
        title={t.language}
        subtitle={label(language)}
        icon="translate"
        onPress={() => setOpen(!open)}
        right={<Icon name={open ? 'expand_less' : 'expand_more'} size={20} color={c.onSurfaceVariant} />}
      />
      {open ? (
        <View accessibilityRole="radiogroup" style={{ paddingHorizontal: spacing.sm, paddingBottom: spacing.sm }}>
          {LANG_OPTIONS.map((pref) => {
            const selected = pref === language;
            return (
              <Pressable
                key={pref}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                onPress={() => {
                  setOpen(false);
                  if (!selected) update({ language: pref });
                }}
                style={({ pressed }) => ({
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: spacing.sm,
                  minHeight: 44,
                  paddingLeft: spacing.md + 20,
                  paddingRight: spacing.xs,
                  borderRadius: radius.md,
                  backgroundColor: pressed ? c.surfaceContainerLow : 'transparent',
                })}>
                <Txt variant="bodyMd" tint={selected ? c.onSurface : c.onSurfaceVariant} style={{ flex: 1 }}>
                  {label(pref)}
                </Txt>
                {selected ? <Icon name="check" size={20} color={c.primary} /> : null}
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

/**
 * Hémisphère des saisons (rythme d'hiver, pause de l'engrais, calendrier du potager).
 * Auto suit la région du téléphone ; la racine remonte l'arbre quand l'hémisphère change.
 */
function HemisphereRow() {
  const t = tr().settings.reminders;
  const pref = useStore((s) => s.settings.hemisphere);
  const update = useStore((s) => s.updateSettings);
  // Hémisphère appliqué (en mode Auto : celui de la région du téléphone), fixé par la racine.
  const winter = getHemisphere() === 'south' ? t.winterSouth : t.winterNorth;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm, paddingHorizontal: spacing.md, paddingBottom: spacing.md }}>
      <View style={{ flex: 1 }}>
        <Txt variant="labelMd" color="onSurfaceVariant">
          {t.hemisphere}
        </Txt>
        <Txt variant="labelSm" color="onSurfaceVariant">
          {pref === 'auto' ? t.fromRegion(winter) : winter}
        </Txt>
      </View>
      <Segmented<HemispherePref>
        value={pref}
        onChange={(v) => update({ hemisphere: v })}
        options={[
          { value: 'auto', label: t.hemisphereAuto },
          { value: 'north', label: t.hemisphereNorth },
          { value: 'south', label: t.hemisphereSouth },
        ]}
      />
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
  const t = tr();
  const ts = t.settings;
  const settings = useStore((s) => s.settings);
  const update = useStore((s) => s.updateSettings);
  const loadSamples = useStore((s) => s.loadSamples);
  const resetAll = useStore((s) => s.resetAll);
  const plantCount = useStore((s) => s.plants.length);
  const plusActive = useStore((s) => s.plusActive);
  const plusEntitled = useStore((s) => s.plusEntitled);
  const plusSimulated = useStore((s) => s.plusSimulated);
  const setPlusSimulated = useStore((s) => s.setPlusSimulated);
  const privacyRequired = useAds((s) => s.privacyRequired);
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
      Alert.alert(ts.reminders.blockedTitle, ts.reminders.blockedBody, [
        { text: ts.reminders.later, style: 'cancel' },
        { text: ts.reminders.openSettings, onPress: () => Linking.openSettings() },
      ]);
    }
  };

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Txt variant="displayLg" accessibilityRole="header">
          {ts.title}
        </Txt>
        <ThemeToggle />
      </View>

      <Section>
        <SectionHeader title={ts.reminders.header} small />
        <ListGroup>
          <View>
            <Row
              title={ts.reminders.grouped}
              subtitle={!settings.notificationsEnabled ? ts.reminders.off : settings.eveningReminder ? ts.reminders.twicePerDay : ts.reminders.oncePerDay}
              onPress={() => setTimeOpen(!timeOpen)}
              right={
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                  <Txt variant="monoMd" tint={settings.notificationsEnabled ? c.primary : c.onSurfaceVariant}>
                    {formatTime(settings.notifHour, settings.notifMinute)}
                  </Txt>
                  <PillToggle label={ts.reminders.grouped} value={settings.notificationsEnabled} onChange={toggleNotifications} />
                </View>
              }
            />
            {timeOpen ? (
              <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.md, gap: spacing.sm }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Txt variant="labelMd" color="onSurfaceVariant">
                    {ts.reminders.hour}
                  </Txt>
                  <Stepper
                    label={ts.reminders.hour}
                    value={settings.notifHour}
                    min={5}
                    max={22}
                    format={(v) => ts.reminders.hourValue(pad(v))}
                    onChange={(v) => update({ notifHour: v })}
                  />
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Txt variant="labelMd" color="onSurfaceVariant">
                    {ts.reminders.minutes}
                  </Txt>
                  <Stepper
                    label={ts.reminders.minutes}
                    value={settings.notifMinute}
                    min={0}
                    max={45}
                    step={15}
                    format={(v) => ts.reminders.minuteValue(pad(v))}
                    onChange={(v) => update({ notifMinute: v })}
                  />
                </View>
              </View>
            ) : null}
          </View>
          {settings.notificationsEnabled ? (
            <View>
              <Row
                title={ts.reminders.evening}
                subtitle={ts.reminders.eveningSubtitle}
                icon="night"
                right={
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                    {settings.eveningReminder ? (
                      <Txt variant="monoMd" tint={c.primary}>
                        {formatTime(settings.eveningHour, 0)}
                      </Txt>
                    ) : null}
                    <PillToggle label={ts.reminders.evening} value={settings.eveningReminder} onChange={(v) => update({ eveningReminder: v })} />
                  </View>
                }
              />
              {settings.eveningReminder ? (
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.md, paddingBottom: spacing.md }}>
                  <Txt variant="labelMd" color="onSurfaceVariant">
                    {ts.reminders.eveningHour}
                  </Txt>
                  <Stepper
                    label={ts.reminders.eveningHourA11y}
                    value={settings.eveningHour}
                    min={16}
                    max={22}
                    format={(v) => ts.reminders.hourValue(pad(v))}
                    onChange={(v) => update({ eveningHour: v })}
                  />
                </View>
              ) : null}
            </View>
          ) : null}
          <View>
            <Row
              title={ts.reminders.seasonal}
              subtitle={ts.reminders.seasonalSubtitle}
              right={<PillToggle label={ts.reminders.seasonal} value={settings.seasonalAdjust} onChange={(v) => update({ seasonalAdjust: v })} />}
            />
            <HemisphereRow />
          </View>
        </ListGroup>
      </Section>

      <Section>
        <SectionHeader title={ts.appearance.header} small />
        <ListGroup>
          <Row
            title={ts.appearance.theme}
            icon="theme"
            right={
              <Segmented<ThemeMode>
                value={settings.themeMode}
                onChange={(v) => update({ themeMode: v })}
                options={[
                  { value: 'system', label: ts.appearance.themeAuto },
                  { value: 'light', label: ts.appearance.themeLight },
                  { value: 'dark', label: ts.appearance.themeDark },
                ]}
              />
            }
          />
          <View style={{ paddingTop: spacing.md }}>
            <AccentPicker />
          </View>
          <LanguagePicker />
        </ListGroup>
      </Section>

      <Section>
        <SectionHeader title={ts.sharing.header} small />
        <ListGroup>
          <Row
            title={ts.sharing.sitter}
            subtitle={ts.sharing.sitterSubtitle}
            icon="share"
            onPress={() => router.push('/plant-sitter')}
            right={<Icon name="chevron_right" size={20} color={c.onSurfaceVariant} />}
          />
          <Row
            title={ts.sharing.household}
            subtitle={ts.sharing.householdSubtitle}
            icon="group"
            iconColor={c.accent}
            onPress={() => router.push('/plus')}
            right={<Icon name="chevron_right" size={20} color={c.onSurfaceVariant} />}
          />
        </ListGroup>
      </Section>

      <Section>
        <SectionHeader title={ts.ads.header} small />
        <ListGroup>
          {plusEntitled ? (
            <Row
              title={ts.ads.plusActive}
              subtitle={ts.ads.plusActiveSubtitle}
              icon="ad_off"
              onPress={() => {
                openSubscriptionManagement();
              }}
              right={<Icon name="link" size={18} color={c.onSurfaceVariant} />}
            />
          ) : plusActive ? (
            <Row title={ts.ads.plusSimulated} subtitle={ts.ads.plusSimulatedSubtitle} icon="ad_off" />
          ) : (
            <Row
              title={ts.ads.removeAds}
              subtitle={ts.ads.removeAdsSubtitle}
              icon="ad_off"
              onPress={() => router.push('/plus')}
              right={<Icon name="chevron_right" size={20} color={c.onSurfaceVariant} />}
            />
          )}
          {privacyRequired && !plusActive ? (
            <Row
              title={ts.ads.adPrivacy}
              subtitle={ts.ads.adPrivacySubtitle}
              icon="privacy"
              onPress={() => {
                showPrivacyOptions();
              }}
              right={<Icon name="chevron_right" size={20} color={c.onSurfaceVariant} />}
            />
          ) : null}
          {PRIVACY_POLICY_URL ? (
            <Row
              title={ts.ads.privacyPolicy}
              subtitle={ts.ads.privacyPolicySubtitle}
              icon="policy"
              onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}
              right={<Icon name="link" size={18} color={c.onSurfaceVariant} />}
            />
          ) : null}
        </ListGroup>
      </Section>

      {__DEV__ ? (
        <Section>
          <SectionHeader title={ts.dev.header} small />
          <ListGroup>
            <Row
              title={ts.dev.simulatePlus}
              subtitle={ts.dev.simulatePlusSubtitle}
              icon="code"
              right={<PillToggle label={ts.dev.simulatePlus} value={plusSimulated} onChange={setPlusSimulated} />}
            />
            <Row
              title={ts.dev.showInterstitial}
              subtitle={ts.dev.showInterstitialSubtitle}
              icon="code"
              onPress={() => {
                if (!debugShowInterstitial()) showToast(ts.dev.interstitialNotLoaded);
              }}
            />
            <Row
              title={ts.dev.resetConsent}
              subtitle={ts.dev.resetConsentSubtitle}
              icon="code"
              onPress={() => {
                debugResetConsent();
                showToast(ts.dev.consentReset);
              }}
            />
          </ListGroup>
        </Section>
      ) : null}

      <Section>
        <SectionHeader title={ts.data.header} small />
        <ListGroup>
          <Row
            title={ts.data.samples}
            subtitle={ts.data.samplesSubtitle}
            icon="sparkle"
            onPress={() => {
              loadSamples();
              showToast(ts.data.samplesAdded);
            }}
          />
          <Row
            title={ts.data.reset}
            subtitle={ts.data.resetSubtitle(plantCount)}
            icon="delete"
            iconColor={c.error}
            onPress={() =>
              Alert.alert(ts.data.resetConfirmTitle, ts.data.resetConfirmBody, [
                { text: t.common.cancel, style: 'cancel' },
                { text: ts.data.resetConfirm, style: 'destructive', onPress: resetAll },
              ])
            }
          />
        </ListGroup>
      </Section>

      <Txt variant="labelSm" color="onSurfaceVariant" center>
        {ts.footer(Constants.expoConfig?.version ?? '')}
      </Txt>
    </Screen>
  );
}
