import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useCareActions } from '@/components/care';
import { GuideLinks } from '@/components/GuideLinks';
import { Icon } from '@/components/Icon';
import { PlantAvatar } from '@/components/PlantAvatar';
import { SeasonStrip, SpeciesFacts } from '@/components/SpeciesInfo';
import { Txt } from '@/components/Txt';
import { Badge, Button, Card, ListGroup, RoundButton, Screen, Section, SectionHeader, Tag, ThemeToggle, TopBar, type Tone } from '@/components/ui';
import { CARE_META, CARE_TYPES, defaultSnoozeDays, effectiveInterval, isOutOfSeason, isPaused, logTime, nextDueOf } from '@/lib/care';
import { diffDays, formatDue, formatInterval, formatMonthShortYear, formatShort, fromKey, monthOf } from '@/lib/dates';
import { guidesFor } from '@/lib/guides';
import { monthName, speciesForPlant } from '@/lib/species';
import { pickPhoto } from '@/lib/photos';
import type { CareLog, CareTask } from '@/lib/types';
import { usePlant, useStore } from '@/store/store';
import { useToday } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

const SEASONS = ['Hiver', 'Hiver', 'Printemps', 'Printemps', 'Printemps', 'Été', 'Été', 'Été', 'Automne', 'Automne', 'Automne', 'Hiver'];

function taskStatus(task: CareTask, today: string, seasonal: boolean): string {
  if (isOutOfSeason(task, today) && task.months) return `Hors saison · dès ${monthName(task.months[0])}`;
  if (isPaused(task, today, seasonal)) return 'Pause hivernale';
  const n = diffDays(today, task.nextDue);
  if (task.type === 'water' && n <= 0) return n === 0 ? "Vérifier aujourd'hui" : `À vérifier · ${-n} j de retard`;
  if (n === 0) return "Aujourd'hui";
  if (n < 0) return `En retard de ${-n} j`;
  if (n > 60) {
    const d = fromKey(task.nextDue);
    return `${SEASONS[d.getMonth()]} ${d.getFullYear()}`;
  }
  if (n === 1) return 'Demain';
  return `Dans ${n} jours`;
}

export default function PlantDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const plant = usePlant(id);
  const allLogs = useStore((s) => s.logs);
  const seasonal = useStore((s) => s.settings.seasonalAdjust);
  const addPhoto = useStore((s) => s.addPhoto);
  const removePhoto = useStore((s) => s.removePhoto);
  const deleteLog = useStore((s) => s.deleteLog);
  const today = useToday();
  const { c } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { markDone, postpone } = useCareActions();
  const [showAll, setShowAll] = useState(false);

  const logs = useMemo(
    () => allLogs.filter((l) => l.plantId === id).sort((a, b) => (a.date === b.date ? (a.at < b.at ? 1 : -1) : a.date < b.date ? 1 : -1)),
    [allLogs, id],
  );

  if (!plant) {
    return (
      <Screen>
        <TopBar left={<RoundButton icon="arrow_back" label="Retour" onPress={() => router.back()} />} />
        <Txt variant="bodyLg" color="onSurfaceVariant">
          Cette plante n&apos;existe plus.
        </Txt>
      </Screen>
    );
  }

  const tasks = CARE_TYPES.map((t) => plant.tasks.find((x) => x.type === t && x.enabled)).filter((t): t is CareTask => !!t);
  const species = speciesForPlant(plant);
  const guides = guidesFor(
    tasks.map((t) => t.type),
    species?.category,
  );
  const water = tasks.find((t) => t.type === 'water');
  const next = nextDueOf(plant, today, seasonal);
  const badge: { tone: Tone; label: string; icon: string } | null = next
    ? diffDays(today, next.nextDue) < 0
      ? { tone: 'overdue', label: formatDue(next.nextDue, today), icon: CARE_META[next.type].icon }
      : next.snoozeCount > 0
        ? { tone: 'postponed', label: `Reporté · ${formatDue(next.nextDue, today)}`, icon: 'snooze' }
        : { tone: 'todo', label: formatDue(next.nextDue, today), icon: CARE_META[next.type].icon }
    : null;

  const onTask = (task: CareTask) => {
    if (task.type === 'water') {
      router.push(`/verifier/${plant.id}`);
      return;
    }
    const days = defaultSnoozeDays(task, today, seasonal);
    Alert.alert(CARE_META[task.type].label, `Prochain rappel : ${formatDue(task.nextDue, today).toLowerCase()}.`, [
      { text: 'Annuler', style: 'cancel' },
      { text: `Reporter de ${days} j`, onPress: () => postpone(plant.id, task.type, days) },
      { text: 'Fait', onPress: () => markDone(plant.id, task.type) },
    ]);
  };

  const onAddPhoto = async () => {
    const uri = await pickPhoto('Photo de croissance');
    if (uri) addPhoto(plant.id, uri);
  };

  const onLog = (log: CareLog) => {
    Alert.alert('Supprimer cette entrée ?', 'Pratique si tu as enregistré un soin par erreur. Le rythme est recalculé.', [
      { text: 'Garder', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => deleteLog(log.id) },
    ]);
  };

  const photos = [...plant.photos].sort((a, b) => (a.date < b.date ? 1 : -1));
  const visibleLogs = showAll ? logs : logs.slice(0, 5);

  return (
    <View style={{ flex: 1, backgroundColor: c.surface }}>
      <Screen gap={spacing.lg} bottomSpace={water ? 96 : spacing.xl}>
        <TopBar
          left={<RoundButton icon="arrow_back" label="Retour à Mes plantes" onPress={() => router.back()} />}
          right={
            <>
              <ThemeToggle />
              <RoundButton icon="edit" label="Modifier la plante" onPress={() => router.push({ pathname: '/plante/edit', params: { id: plant.id } })} />
            </>
          }
        />

        <View style={{ gap: spacing.md }}>
          <Pressable accessibilityRole="button" accessibilityLabel={plant.photoUri ? 'Photo de la plante' : 'Ajouter une photo'} onPress={plant.photoUri ? undefined : onAddPhoto}>
            <PlantAvatar seed={plant.id} uri={plant.photoUri} width="100%" height={224} rounded={radius.xxl} />
            {!plant.photoUri ? (
              <View style={{ position: 'absolute', right: spacing.md, bottom: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.xs, backgroundColor: c.surfaceContainerLowest, borderRadius: radius.full, paddingHorizontal: spacing.md, paddingVertical: spacing.xs }}>
                <Icon name="add_a_photo" size={16} color={c.onSurface} />
                <Txt variant="labelMd">Ajouter une photo</Txt>
              </View>
            ) : null}
          </Pressable>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: spacing.sm }}>
            <View style={{ flex: 1 }}>
              <Txt variant="headlineLg">{plant.name}</Txt>
              <Txt variant="bodyMd" color="onSurfaceVariant">
                {[plant.room, plant.location].filter(Boolean).join(' · ')}
              </Txt>
            </View>
            {badge ? <Badge tone={badge.tone} icon={badge.icon} label={badge.label} /> : null}
          </View>
          {plant.tags.length > 0 ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
              {plant.tags.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </View>
          ) : null}
        </View>

        <Section>
          <SectionHeader title="Rappels de soins" />
          {tasks.length === 0 ? (
            <Card variant="low">
              <Txt variant="bodyMd" color="onSurfaceVariant">
                Aucun rappel actif. Touche le crayon pour choisir les soins à suivre.
              </Txt>
            </Card>
          ) : (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
              {tasks.map((task) => {
                const due = !isPaused(task, today, seasonal) && diffDays(today, task.nextDue) <= 0;
                const iconColor = due ? c.primary : c.onSurfaceVariant;
                return (
                  <Card key={task.type} padding={spacing.md} gap={spacing.xs} style={{ width: '48.5%', flexGrow: 1 }} onPress={() => onTask(task)}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Icon name={CARE_META[task.type].icon} size={20} color={iconColor} />
                      <Txt variant="monoMd" tint={iconColor}>
                        {formatInterval(effectiveInterval(task, today, seasonal))}
                      </Txt>
                    </View>
                    <Txt variant="titleMd">{CARE_META[task.type].label}</Txt>
                    <Txt variant="labelMd" color="onSurfaceVariant">
                      {taskStatus(task, today, seasonal)}
                    </Txt>
                  </Card>
                );
              })}
            </View>
          )}
          {water && water.interval !== water.baseInterval ? (
            <Txt variant="labelMd" color="onSurfaceVariant">
              Rythme d&apos;arrosage appris : {formatInterval(water.interval)} (départ {formatInterval(water.baseInterval)}).
            </Txt>
          ) : null}
        </Section>

        {species ? (
          <Section>
            <SectionHeader
              title="Fiche de soin"
              right={
                <Pressable accessibilityRole="link" hitSlop={10} onPress={() => router.push({ pathname: '/catalogue/[id]', params: { id: species.id } })}>
                  <Txt variant="labelMd" color="primary">
                    Fiche complète
                  </Txt>
                </Pressable>
              }
            />
            <SpeciesFacts species={species} />
            <Txt variant="bodyMd" color="onSurfaceVariant">
              {species.tip}
            </Txt>
            {species.sow || species.harvest ? <SeasonStrip species={species} month={monthOf(today) + 1} /> : null}
          </Section>
        ) : null}

        {plant.notes ? (
          <Card variant="low" padding={spacing.md} gap={spacing.xs}>
            <Txt variant="titleMd">Notes</Txt>
            <Txt variant="bodyMd" color="onSurfaceVariant">
              {plant.notes}
            </Txt>
          </Card>
        ) : null}

        <Section>
          <SectionHeader
            title="Journal photo"
            right={
              <Pressable accessibilityRole="button" hitSlop={10} onPress={onAddPhoto}>
                <Txt variant="labelMd" color="primary">
                  + Ajouter
                </Txt>
              </Pressable>
            }
          />
          {photos.length === 0 ? (
            <Txt variant="bodyMd" color="onSurfaceVariant">
              Une photo de temps en temps, et tu verras ta plante grandir sur une frise.
            </Txt>
          ) : (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
              {photos.map((ph, i) => (
                <Pressable
                  key={ph.id}
                  style={{ width: '31.5%', gap: spacing.xs }}
                  accessibilityLabel={`Photo du ${formatShort(ph.date)}`}
                  onLongPress={() =>
                    Alert.alert('Retirer cette photo ?', undefined, [
                      { text: 'Garder', style: 'cancel' },
                      { text: 'Retirer', style: 'destructive', onPress: () => removePhoto(plant.id, ph.id) },
                    ])
                  }>
                  <Image source={{ uri: ph.uri }} style={{ width: '100%', height: 96, borderRadius: radius.lg, opacity: Math.max(0.7, 1 - i * 0.15) }} contentFit="cover" />
                  <Txt variant="labelSm" color="onSurfaceVariant">
                    {formatMonthShortYear(ph.date)}
                  </Txt>
                </Pressable>
              ))}
            </View>
          )}
        </Section>

        <GuideLinks guides={guides} />

        <Section>
          <SectionHeader
            title="Historique récent"
            right={
              <Pressable accessibilityRole="button" hitSlop={10} onPress={() => router.push({ pathname: '/soin-passe', params: { plantId: plant.id } })}>
                <Txt variant="labelMd" color="primary">
                  + Soin oublié
                </Txt>
              </Pressable>
            }
          />
          {logs.length === 0 ? (
            <Txt variant="bodyMd" color="onSurfaceVariant">
              Aucun soin enregistré pour l&apos;instant.
            </Txt>
          ) : (
            <ListGroup>
              {visibleLogs.map((log) => (
                <Pressable
                  key={log.id}
                  onLongPress={() => onLog(log)}
                  onPress={() => onLog(log)}
                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.md, gap: spacing.sm }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flex: 1 }}>
                    <Icon name={log.kind === 'done' ? CARE_META[log.type].icon : 'snooze'} size={18} color={log.kind === 'done' ? c.statusDone : c.statusPostponed} />
                    <Txt variant="bodyMd" style={{ flex: 1 }} numberOfLines={2}>
                      {log.kind === 'done'
                        ? `${CARE_META[log.type].doneLabel}${log.backfilled ? ' · saisi après coup' : ''}`
                        : `Reporté (+${log.snoozeDays ?? 0} j)${log.note ? ` · ${log.note}` : ''}`}
                    </Txt>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Txt variant="monoMd" color="onSurfaceVariant">
                      {formatShort(log.date)}
                    </Txt>
                    {logTime(log) ? (
                      <Txt variant="labelSm" color="onSurfaceVariant" tabular>
                        {logTime(log)}
                      </Txt>
                    ) : null}
                  </View>
                </Pressable>
              ))}
            </ListGroup>
          )}
          {logs.length > 5 ? (
            <Button label={showAll ? 'Voir moins' : `Voir tout l'historique (${logs.length})`} variant="ghost" size="sm" onPress={() => setShowAll(!showAll)} />
          ) : null}
        </Section>
      </Screen>

      {water ? (
        <View style={{ position: 'absolute', left: spacing.page, right: spacing.page, bottom: insets.bottom + spacing.lg }}>
          <Button label="Vérifier la terre maintenant" icon="water_drop" onPress={() => router.push(`/verifier/${plant.id}`)} style={{ elevation: 3 }} />
        </View>
      ) : null}
    </View>
  );
}
