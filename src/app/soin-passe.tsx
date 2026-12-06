import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Txt } from '@/components/Txt';
import { Button, Chip, Field, RoundButton, Screen, Section, Stepper, ThemeToggle, TopBar } from '@/components/ui';
import { tr } from '@/i18n';
import { CARE_META, CARE_TYPES } from '@/lib/care';
import { addDays, formatLong, formatTime, todayKey } from '@/lib/dates';
import type { CareType } from '@/lib/types';
import { useStore } from '@/store/store';
import { useUi } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { spacing } from '@/theme/typography';

const pad = (n: number) => String(n).padStart(2, '0');

function agoLabel(v: number) {
  const t = tr().dates;
  if (v === 0) return t.today;
  if (v === 1) return t.yesterday;
  return t.daysAgo(v);
}

export default function PastCareScreen() {
  const params = useLocalSearchParams<{ plantId?: string }>();
  const plants = useStore((s) => s.plants);
  const complete = useStore((s) => s.complete);
  const undo = useStore((s) => s.undo);
  const showToast = useUi((s) => s.showToast);
  const { c } = useAppTheme();
  const insets = useSafeAreaInsets();
  const t = tr();

  const [plantId, setPlantId] = useState(params.plantId ?? plants[0]?.id);
  const plant = plants.find((p) => p.id === plantId);
  const enabledTypes = plant ? CARE_TYPES.filter((ct) => plant.tasks.some((x) => x.type === ct && x.enabled)) : [];
  const types = enabledTypes.length ? enabledTypes : CARE_TYPES;
  const [type, setType] = useState<CareType>('water');
  const [ago, setAgo] = useState(1);
  const [note, setNote] = useState('');
  // Heure du soin : -1 = inconnue (rien n'est affiché dans l'historique).
  const [hour, setHour] = useState(-1);
  const [minute, setMinute] = useState(0);

  const effectiveType = types.includes(type) ? type : types[0];
  const date = addDays(todayKey(), -ago);
  // Aujourd'hui, l'heure ne peut pas dépasser l'heure actuelle.
  const maxHour = ago === 0 ? new Date().getHours() : 23;
  const shownHour = Math.min(hour, maxHour);
  const time = shownHour >= 0 ? formatTime(shownHour, minute) : undefined;

  const save = () => {
    if (!plant) return;
    complete(plant.id, effectiveType, { date, note: note.trim() || undefined, backfilled: true, time });
    showToast(t.check.pastSaved(CARE_META[effectiveType].doneLabel, ago, time), { label: t.common.undo, onPress: undo });
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.surface }}>
      <Screen gap={spacing.lg} bottomSpace={spacing.lg}>
        <TopBar left={<RoundButton icon="close" label={t.common.close} onPress={() => router.back()} />} title={t.check.pastTitle} right={<ThemeToggle />} />
        <Txt variant="bodyLg" color="onSurfaceVariant">
          {t.check.pastIntro}
        </Txt>

        {plants.length === 0 ? (
          <Txt variant="bodyMd" color="onSurfaceVariant">
            {t.check.addPlantFirst}
          </Txt>
        ) : (
          <>
            <Section gap={spacing.xs}>
              <Txt variant="labelMd" color="onSurfaceVariant">
                {t.check.plant}
              </Txt>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
                {plants.map((p) => (
                  <Chip key={p.id} label={p.name} selected={p.id === plantId} bordered={false} onPress={() => setPlantId(p.id)} />
                ))}
              </View>
            </Section>

            <Section gap={spacing.xs}>
              <Txt variant="labelMd" color="onSurfaceVariant">
                {t.check.care}
              </Txt>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
                {types.map((ct) => (
                  <Chip key={ct} label={CARE_META[ct].label} icon={CARE_META[ct].icon} selected={ct === effectiveType} bordered={false} onPress={() => setType(ct)} />
                ))}
              </View>
            </Section>

            <Section gap={spacing.xs}>
              <Txt variant="labelMd" color="onSurfaceVariant">
                {t.check.when}
              </Txt>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Stepper label={t.check.daysElapsed} value={ago} min={0} max={60} onChange={setAgo} format={agoLabel} />
                <Txt variant="labelMd" color="onSurfaceVariant">
                  {formatLong(date)}
                </Txt>
              </View>
            </Section>

            <Section gap={spacing.xs}>
              <Txt variant="labelMd" color="onSurfaceVariant">
                {t.check.whatTime}
              </Txt>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Stepper
                  label={t.check.careHour}
                  value={shownHour}
                  min={-1}
                  max={maxHour}
                  onChange={setHour}
                  format={(v) => (v < 0 ? t.check.unknownHour : t.check.hour(pad(v)))}
                />
                {shownHour >= 0 ? (
                  <Stepper label={t.check.minutes} value={minute} min={0} max={45} step={15} onChange={setMinute} format={(v) => pad(v)} />
                ) : null}
              </View>
            </Section>

            <Field label={t.check.note} value={note} onChangeText={setNote} placeholder={t.check.notePlaceholder} />
          </>
        )}
      </Screen>
      <View style={{ paddingHorizontal: spacing.page, paddingTop: spacing.md, paddingBottom: insets.bottom + spacing.md }}>
        <Button label={t.check.savePast} icon="history" disabled={!plant} onPress={save} />
      </View>
    </View>
  );
}
