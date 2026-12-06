import { router } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { initBilling, loadOffer, openSubscriptionManagement, purchasePlus, restorePlus, useBilling } from '@/billing/billing';
import { ctaLabel, termsText } from '@/billing/plus';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Button, Card, RoundButton, Screen, ThemeToggle, TopBar } from '@/components/ui';
import { tr } from '@/i18n';
import { useStore } from '@/store/store';
import { useUi } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

/** Outils annoncés pour plus tard : affichés comme tels, jamais comme inclus. */
const UPCOMING = [
  { icon: 'photo_camera', key: 'photoId' },
  { icon: 'healing', key: 'diagnosis' },
  { icon: 'wb_sunny', key: 'luxmeter' },
  { icon: 'group', key: 'sharing' },
] as const;

/** Offre affichée tant que Google Play ne l'a pas renvoyée (celle configurée dans la Play Console : 14 jours puis 24 €/an). */
const FALLBACK_TRIAL_DAYS = 14;
const FALLBACK_PERIOD = 'P1Y';

/** Paywall discret (maquette 11) : tout l'essentiel reste gratuit. */
export default function PlusScreen() {
  const t = tr();
  const { c } = useAppTheme();
  const plusActive = useStore((s) => s.plusActive);
  const plusEntitled = useStore((s) => s.plusEntitled);
  const { status, offer, loadingOffer, purchasing, pending, restoring } = useBilling();
  const showToast = useUi((s) => s.showToast);

  // Prix et éligibilité à l'essai relus à chaque ouverture (Google Play déconseille une offre périmée).
  useEffect(() => {
    if (useBilling.getState().status === 'ready') loadOffer().catch(() => {});
    else initBilling().catch(() => {});
  }, []);

  const restore = async () => {
    const result = await restorePlus();
    if (result === 'restored') showToast(t.plus.restored);
    else if (result === 'none') showToast(t.plus.noneFound);
    else showToast(t.plus.restoreFailed);
  };

  const connecting = status === 'idle' || status === 'connecting' || loadingOffer;
  const unavailableNote =
    status === 'unavailable' ? t.plus.unavailableDevice : status === 'ready' && !loadingOffer && !offer ? t.plus.unavailable : null;
  const shownOffer = offer ?? { trialDays: FALLBACK_TRIAL_DAYS, price: t.plus.fallbackPrice, period: FALLBACK_PERIOD };

  return (
    <Screen gap={spacing.lg} contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}>
      <TopBar left={<RoundButton icon="close" label={t.common.close} onPress={() => router.back()} />} right={<ThemeToggle />} />
      <View style={{ gap: spacing.lg }}>
        <View style={{ gap: spacing.xs }}>
          <Txt variant="labelMd" color="primary">
            Mind the Pot+
          </Txt>
          <Txt variant="headlineLg">{t.plus.headline}</Txt>
          <Txt variant="bodyMd" color="onSurfaceVariant">
            {t.plus.intro}
          </Txt>
        </View>
        <View style={{ borderRadius: radius.xxl, backgroundColor: c.statusDoneContainer, padding: spacing.md, gap: spacing.xs }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
            <Icon name="check_circle" size={18} color={c.onStatusDoneContainer} />
            <Txt variant="titleMd" tint={c.onStatusDoneContainer}>
              {t.plus.freeTitle}
            </Txt>
          </View>
          <Txt variant="bodyMd" tint={c.onStatusDoneContainer}>
            {t.plus.freeList}
          </Txt>
          <Txt variant="labelMd" tint={c.onStatusDoneContainer}>
            {t.plus.freeAds}
          </Txt>
        </View>
        <Card radiusSize="xxl" padding={spacing.md} gap={spacing.sm}>
          <Txt variant="titleMd">{t.plus.includedTitle}</Txt>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
            <Icon name="ad_off" size={18} color={c.primary} />
            <Txt variant="bodyMd">{t.plus.noAds}</Txt>
          </View>
          <Txt variant="labelMd" color="onSurfaceVariant" style={{ marginTop: spacing.xs }}>
            {t.plus.upcomingTitle}
          </Txt>
          {UPCOMING.map((f) => (
            <View key={f.key} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
              <Icon name={f.icon} size={18} color={c.onSurfaceVariant} />
              <Txt variant="bodyMd" color="onSurfaceVariant">
                {t.plus.upcoming[f.key]}
              </Txt>
            </View>
          ))}
        </Card>
      </View>
      <View style={{ gap: spacing.sm }}>
        {plusActive ? (
          <>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs }}>
              <Icon name="check_circle" size={18} color={c.primary} />
              <Txt variant="titleMd">{plusEntitled ? t.plus.active : t.plus.simulated}</Txt>
            </View>
            {plusEntitled ? (
              <Button
                label={t.plus.manage}
                variant="secondary"
                size="md"
                onPress={() => {
                  openSubscriptionManagement();
                }}
              />
            ) : null}
            <Button label={t.common.close} variant="ghost" size="md" onPress={() => router.back()} />
          </>
        ) : (
          <>
            {pending ? (
              <Txt variant="bodyMd" color="onSurfaceVariant" style={{ textAlign: 'center' }}>
                {t.plus.pendingNote}
              </Txt>
            ) : null}
            {unavailableNote ? (
              <Txt variant="bodyMd" color="onSurfaceVariant" style={{ textAlign: 'center' }}>
                {unavailableNote}
              </Txt>
            ) : null}
            {connecting && !offer ? <ActivityIndicator color={c.primary} /> : null}
            <Button
              label={purchasing ? t.plus.opening : ctaLabel(shownOffer)}
              disabled={purchasing || restoring || pending || (connecting && !offer)}
              onPress={() => {
                purchasePlus();
              }}
            />
            <Txt variant="labelSm" color="onSurfaceVariant" style={{ textAlign: 'center' }}>
              {termsText(shownOffer)}
            </Txt>
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              <Button
                label={restoring ? t.plus.searching : t.plus.restore}
                variant="ghost"
                size="md"
                style={{ flex: 1 }}
                disabled={restoring || purchasing}
                onPress={restore}
              />
              <Button label={t.plus.freeVersion} variant="ghost" size="md" style={{ flex: 1 }} onPress={() => router.back()} />
            </View>
          </>
        )}
      </View>
    </Screen>
  );
}
