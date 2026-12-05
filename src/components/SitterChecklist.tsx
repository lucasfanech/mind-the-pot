import { Pressable, View } from 'react-native';

import { tr } from '@/i18n';
import { CARE_META } from '@/lib/care';
import { formatTime } from '@/lib/dates';
import type { SitterPlant } from '@/lib/sitter';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

import { Icon } from './Icon';
import { PlantAvatar } from './PlantAvatar';
import { Txt } from './Txt';

interface Props {
  plants: SitterPlant[];
  day: number;
  /** clé "jour:nom" → horodatage ISO */
  checks: Record<string, string>;
  onToggle: (key: string) => void;
}

/** Checklist du gardien pour un jour donné (maquette 08, côté gardien). */
export function SitterChecklist({ plants, day, checks, onToggle }: Props) {
  const { c } = useAppTheme();
  const t = tr().sitter;
  const items = plants.filter((p) => p.d[day]?.length);
  if (items.length === 0) {
    return (
      <Txt variant="bodyMd" color="onSurfaceVariant">
        {t.nothingThatDay}
      </Txt>
    );
  }
  return (
    <View style={{ gap: spacing.sm }}>
      {items.map((p) => {
        const key = `${day}:${p.n}`;
        const doneAt = checks[key];
        const d = doneAt ? new Date(doneAt) : null;
        const cares = t.careList(p.d[day].map((type) => CARE_META[type].label));
        return (
          <Pressable
            key={key}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: !!doneAt }}
            onPress={() => onToggle(key)}
            style={({ pressed }) => ({
              borderRadius: radius.xl,
              backgroundColor: c.surfaceContainerLowest,
              padding: spacing.md,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: spacing.sm,
              opacity: pressed ? 0.85 : 1,
            })}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flex: 1 }}>
              <PlantAvatar seed={p.a ?? p.n} size={40} rounded={radius.lg} />
              <View style={{ flex: 1 }}>
                <Txt variant="titleMd" strike={!!doneAt}>
                  {p.n} ({p.r})
                </Txt>
                {d ? (
                  <Txt variant="bodyMd" tint={c.statusDone}>
                    {t.doneAt(formatTime(d.getHours(), d.getMinutes()))}
                  </Txt>
                ) : (
                  <Txt variant="bodyMd" color="onSurfaceVariant">
                    {p.i}
                    {p.i.toLowerCase().includes(cares.toLowerCase()) ? '' : ` · ${cares}`}
                  </Txt>
                )}
              </View>
            </View>
            <Icon name={doneAt ? 'check_circle' : 'radio_button_unchecked'} size={24} color={doneAt ? c.statusDone : c.primary} />
          </Pressable>
        );
      })}
    </View>
  );
}
