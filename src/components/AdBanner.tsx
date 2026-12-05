import { useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { BannerAd, BannerAdSize } from 'react-native-google-mobile-ads';

import { UNITS, useAdsEnabled } from '@/ads/ads';
import { Txt } from '@/components/Txt';
import { tr } from '@/i18n';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

/**
 * Bannière intégrée au fil d'un écran de lecture, signalée « Publicité ».
 * Rien n'est rendu pour un abonné Mind the Pot+, avant le consentement, ou si aucune pub n'est servie.
 */
export function AdBanner() {
  const enabled = useAdsEnabled();
  const { width } = useWindowDimensions();
  const { c } = useAppTheme();
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!enabled || !UNITS.banner || failed) return null;

  return (
    <View
      accessibilityLabel={tr().common.ad}
      style={
        loaded
          ? { gap: spacing.xs, paddingVertical: spacing.sm, borderRadius: radius.xl, backgroundColor: c.surfaceContainerLow, alignItems: 'center', overflow: 'hidden' }
          : { alignItems: 'center' }
      }>
      {loaded ? (
        <Txt variant="labelSm" color="onSurfaceVariant">
          {tr().common.ad}
        </Txt>
      ) : null}
      <BannerAd
        unitId={UNITS.banner}
        size={BannerAdSize.INLINE_ADAPTIVE_BANNER}
        width={Math.round(width - spacing.page * 2)}
        maxHeight={120}
        onAdLoaded={() => setLoaded(true)}
        onAdFailedToLoad={() => setFailed(true)}
      />
    </View>
  );
}
