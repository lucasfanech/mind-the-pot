import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Txt } from '@/components/Txt';
import { Button, Chip, Field, RoundButton, Screen, Section, Stepper, ThemeToggle, TopBar } from '@/components/ui';
import { CARE_META, CARE_TYPES } from '@/lib/care';
import { addDays, formatLong, formatTime, todayKey } from '@/lib/dates';
import type { CareType } from '@/lib/types';
import { useStore } from '@/store/store';
import { useUi } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { spacing } from '@/theme/typography';

const pad = (n: number) => String(n).padStart(2, '0');

function agoLabel(v: number) {
  if (v === 0) return "Aujourd'hui";
  if (v === 1) return 'Hier';
  return `Il y a ${v} j`;
}

export default function PastCareScreen() {
  const params = useLocalSearchParams<{ plantId?: string }>();
  const plants = useStore((s) => s.plants);
  const complete = useStore((s) => s.complete);
  const undo = useStore((s) => s.undo);
  const showToast = useUi((s) => s.showToast);
  const { c } = useAppTheme();
  const insets = useSafeAreaInsets();

  const [plantId, setPlantId] = useState(params.plantId ?? plants[0]?.id);
  const plant = plants.find((p) => p.id === plantId);
  const enabledTypes = plant ? CARE_TYPES.filter((t) => plant.tasks.some((x) => x.type === t && x.enabled)) : [];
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
    const when = `${agoLabel(ago).toLowerCase()}${time ? ` à ${time}` : ''}`;
    showToast(`${CARE_META[effectiveType].doneLabel} · ${when} · rythme recalculé`, { label: 'Annuler', onPress: undo });
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.surface }}>
      <Screen gap={spacing.lg} bottomSpace={spacing.lg}>
        <TopBar left={<RoundButton icon="close" label="Fermer" onPress={() => router.back()} />} title="Soin oublié" right={<ThemeToggle />} />
        <Txt variant="bodyLg" color="onSurfaceVariant">
          Tu l&apos;as arrosée hier ? Enregistre-le ici pour garder son rythme juste.
        </Txt>

        {plants.length === 0 ? (
          <Txt variant="bodyMd" color="onSurfaceVariant">
            Ajoute d&apos;abord une plante.
          </Txt>
        ) : (
          <>
            <Section gap={spacing.xs}>
              <Txt variant="labelMd" color="onSurfaceVariant">
                Plante
              </Txt>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
                {plants.map((p) => (
                  <Chip key={p.id} label={p.name} selected={p.id === plantId} bordered={false} onPress={() => setPlantId(p.id)} />
                ))}
              </View>
            </Section>

            <Section gap={spacing.xs}>
              <Txt variant="labelMd" color="onSurfaceVariant">
                Soin
              </Txt>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
                {types.map((t) => (
                  <Chip key={t} label={CARE_META[t].label} icon={CARE_META[t].icon} selected={t === effectiveType} bordered={false} onPress={() => setType(t)} />
                ))}
              </View>
            </Section>

            <Section gap={spacing.xs}>
              <Txt variant="labelMd" color="onSurfaceVariant">
                Quand ?
              </Txt>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Stepper label="Jours écoulés" value={ago} min={0} max={60} onChange={setAgo} format={agoLabel} />
                <Txt variant="labelMd" color="onSurfaceVariant">
                  {formatLong(date)}
                </Txt>
              </View>
            </Section>

            <Section gap={spacing.xs}>
              <Txt variant="labelMd" color="onSurfaceVariant">
                À quelle heure ? (facultatif)
              </Txt>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Stepper
                  label="Heure du soin"
                  value={shownHour}
                  min={-1}
                  max={maxHour}
                  onChange={setHour}
                  format={(v) => (v < 0 ? 'Inconnue' : `${pad(v)} h`)}
                />
                {shownHour >= 0 ? (
                  <Stepper label="Minutes" value={minute} min={0} max={45} step={15} onChange={setMinute} format={(v) => pad(v)} />
                ) : null}
              </View>
            </Section>

            <Field label="Note (facultatif)" value={note} onChangeText={setNote} placeholder="Ex. arrosée par la voisine" />
          </>
        )}
      </Screen>
      <View style={{ paddingHorizontal: spacing.page, paddingTop: spacing.md, paddingBottom: insets.bottom + spacing.md }}>
        <Button label="Enregistrer un soin passé" icon="history" disabled={!plant} onPress={save} />
      </View>
    </View>
  );
}
