import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { tr } from '@/i18n';
import { formatShort, type DayKey } from '@/lib/dates';
import { alpha } from '@/theme/colors';
import { useAppTheme } from '@/theme/theme';
import { spacing } from '@/theme/typography';

import { Txt } from './Txt';

const PLOT = 112;
const BAR = 18;

/**
 * Soins par semaine : une seule série, une seule couleur. Toucher une colonne affiche sa valeur
 * (la semaine en cours par défaut). Barres fines arrondies en haut, carrées sur la ligne de base.
 */
export function WeeklyBars({ data }: { data: { start: DayKey; count: number }[] }) {
  const { c } = useAppTheme();
  const [selected, setSelected] = useState(data.length - 1);
  const max = Math.max(1, ...data.map((d) => d.count));
  const sel = data[selected] ?? data[data.length - 1];
  const isCurrent = selected === data.length - 1;
  const t = tr().stats.bars;

  return (
    <View style={{ gap: spacing.sm }}>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: spacing.xs }} accessibilityLiveRegion="polite">
        <Txt variant="titleMd">{t.count(sel.count)}</Txt>
        <Txt variant="labelMd" color="onSurfaceVariant">
          {isCurrent ? t.thisWeek : t.weekOf(formatShort(sel.start))}
        </Txt>
      </View>
      <View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: PLOT }}>
          {data.map((d, i) => {
            const h = d.count > 0 ? Math.max(4, Math.round((d.count / max) * PLOT)) : 0;
            const active = i === selected;
            return (
              <Pressable
                key={d.start}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={t.columnA11y(formatShort(d.start), d.count)}
                onPress={() => setSelected(i)}
                style={{ flex: 1, height: PLOT, alignItems: 'center', justifyContent: 'flex-end' }}>
                {h > 0 ? (
                  <View
                    style={{
                      width: BAR,
                      height: h,
                      borderTopLeftRadius: 4,
                      borderTopRightRadius: 4,
                      backgroundColor: active ? c.primary : alpha(c.primary, 0.45),
                    }}
                  />
                ) : null}
              </Pressable>
            );
          })}
        </View>
        <View style={{ height: 1, backgroundColor: c.outlineVariant }} />
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Txt variant="labelSm" color="onSurfaceVariant">
          {formatShort(data[0].start)}
        </Txt>
        <Txt variant="labelSm" color="onSurfaceVariant">
          {t.axisThisWeek}
        </Txt>
      </View>
    </View>
  );
}
