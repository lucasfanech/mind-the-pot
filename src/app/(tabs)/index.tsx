import { router } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, View } from 'react-native';

import { rhythmLabel, useCareActions } from '@/components/care';
import { PlantAvatar } from '@/components/PlantAvatar';
import { Celebration, EmptyPlants } from '@/components/states';
import { Txt } from '@/components/Txt';
import { Badge, Button, Card, ListGroup, RoundButton, Screen, Section, SectionHeader, ThemeToggle } from '@/components/ui';
import { tr } from '@/i18n';
import { CARE_META, dueItems, seasonLabel, type DueItem } from '@/lib/care';
import { formatDue, formatLong } from '@/lib/dates';
import { useStore } from '@/store/store';
import { useToday } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

const uniquePlants = (items: DueItem[]) => new Set(items.map((i) => i.plant.id)).size;

export default function TodayScreen() {
  const today = useToday();
  const plants = useStore((s) => s.plants);
  const seasonal = useStore((s) => s.settings.seasonalAdjust);
  const { markDone, postpone } = useCareActions();
  const { c } = useAppTheme();
  const t = tr();

  const { todayItems, overdue, upcoming } = useMemo(() => {
    const all = dueItems(plants, today, seasonal, 7);
    const todayList = all.filter((i) => i.status === 'today');
    // Le soin d'arrosage passe en tête : c'est le geste principal du jour.
    todayList.sort((a, b) => Number(b.task.type === 'water') - Number(a.task.type === 'water'));
    return {
      todayItems: todayList,
      overdue: all.filter((i) => i.status === 'overdue'),
      upcoming: all.filter((i) => i.status === 'upcoming'),
    };
  }, [plants, today, seasonal]);

  const season = seasonLabel(today, seasonal);
  const hero = todayItems[0];
  const restToday = todayItems.slice(1);

  return (
    <Screen bottomSpace={spacing.xl}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: spacing.sm }}>
        <View style={{ flex: 1 }}>
          <Txt variant="labelMd" color="onSurfaceVariant">
            {formatLong(today)}
            {season ? ` · ${season}` : ''}
          </Txt>
          <Txt variant="displayLg" accessibilityRole="header">
            {t.today.title}
          </Txt>
        </View>
        <View style={{ flexDirection: 'row', gap: spacing.xs }}>
          <ThemeToggle />
          <RoundButton icon="add" label={t.today.addPlant} variant="primary" onPress={() => router.push('/plante/edit')} />
        </View>
      </View>

      {plants.length === 0 ? (
        <EmptyPlants />
      ) : (
        <>
          {hero ? (
            <Section>
              <SectionHeader
                title={t.today.checkNow}
                right={
                  <Txt variant="labelMd" color="onSurfaceVariant" tabular>
                    {t.today.plantCount(uniquePlants(todayItems))}
                  </Txt>
                }
              />
              <HeroCard item={hero} today={today} seasonal={seasonal} onDone={markDone} onSnooze={postpone} />
              {restToday.length > 0 ? (
                <ListGroup>
                  {restToday.map((item) => (
                    <DueRow key={`${item.plant.id}-${item.task.type}`} item={item} today={today} onDone={markDone} />
                  ))}
                </ListGroup>
              ) : null}
            </Section>
          ) : null}

          {overdue.length > 0 ? (
            <Section>
              <SectionHeader title={t.today.overdue} right={<Badge tone="overdue" icon="schedule" label={t.today.plantCount(uniquePlants(overdue))} />} />
              <ListGroup>
                {overdue.map((item) => (
                  <DueRow key={`${item.plant.id}-${item.task.type}`} item={item} today={today} onDone={markDone} />
                ))}
              </ListGroup>
            </Section>
          ) : null}

          {!hero && overdue.length === 0 ? <Celebration /> : null}

          <Section>
            <SectionHeader
              title={t.today.upcoming}
              right={
                <Pressable accessibilityRole="button" hitSlop={10} onPress={() => router.push('/soin-passe')}>
                  <Txt variant="labelMd" color="primary">
                    {t.today.pastCare}
                  </Txt>
                </Pressable>
              }
            />
            {upcoming.length === 0 ? (
              <Txt variant="bodyMd" color="onSurfaceVariant">
                {t.today.nothingUpcoming}
              </Txt>
            ) : (
              upcoming.slice(0, 6).map((item) => (
                <Pressable
                  key={`${item.plant.id}-${item.task.type}`}
                  accessibilityRole="button"
                  onPress={() => router.push(`/plante/${item.plant.id}`)}
                  style={({ pressed }) => ({
                    borderRadius: radius.xl,
                    backgroundColor: c.surfaceContainerLow,
                    padding: spacing.md,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: spacing.md,
                    opacity: pressed ? 0.85 : 1,
                  })}>
                  <PlantAvatar seed={item.plant.id} uri={item.plant.photoUri} size={40} />
                  <View style={{ flex: 1 }}>
                    <Txt variant="titleMd" numberOfLines={1}>
                      {item.plant.name}
                    </Txt>
                    <Txt variant="bodyMd" color="onSurfaceVariant">
                      {item.plant.room} · {CARE_META[item.task.type].label}
                    </Txt>
                  </View>
                  <Txt variant="monoMd" color="onSurfaceVariant">
                    {formatDue(item.task.nextDue, today)}
                  </Txt>
                </Pressable>
              ))
            )}
            {upcoming.length > 6 ? (
              <Button label={t.today.seeMore(upcoming.length - 6)} variant="ghost" size="sm" onPress={() => router.navigate('/calendrier')} />
            ) : null}
          </Section>
        </>
      )}
    </Screen>
  );
}

interface HeroProps {
  item: DueItem;
  today: string;
  seasonal: boolean;
  onDone: (plantId: string, type: DueItem['task']['type']) => void;
  onSnooze: (plantId: string, type: DueItem['task']['type']) => unknown;
}

/** Carte focale "card-action" de la maquette 02. */
function HeroCard({ item, today, seasonal, onDone, onSnooze }: HeroProps) {
  const { plant, task } = item;
  const isWater = task.type === 'water';
  const t = tr();
  return (
    <Card onPress={() => router.push(isWater ? `/verifier/${plant.id}` : `/plante/${plant.id}`)}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <PlantAvatar seed={plant.id} uri={plant.photoUri} size={56} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.xs }}>
            <Txt variant="titleLg" numberOfLines={1} style={{ flexShrink: 1 }}>
              {plant.name}
            </Txt>
            <Badge tone="todo" icon={CARE_META[task.type].icon} label={t.today.hero.todo} />
          </View>
          <Txt variant="bodyMd" color="onSurfaceVariant" numberOfLines={1}>
            {plant.room} · {isWater ? rhythmLabel(task, today, seasonal) : CARE_META[task.type].label}
          </Txt>
        </View>
      </View>
      <Txt variant="bodyMd" color="onSurfaceVariant">
        {t.today.hints[task.type]}
      </Txt>
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Button
          label={isWater ? t.today.hero.stillMoist : t.today.hero.snooze}
          variant="secondary"
          size="md"
          style={{ flex: 1 }}
          onPress={() => onSnooze(plant.id, task.type)}
        />
        <Button
          label={isWater ? t.today.hero.dryWatered : t.today.hero.done}
          icon="check"
          size="md"
          style={{ flex: 1 }}
          onPress={() => onDone(plant.id, task.type)}
        />
      </View>
    </Card>
  );
}

/** Ligne "list-trailing-action" : action rapide à droite. */
function DueRow({ item, onDone }: { item: DueItem; today: string; onDone: HeroProps['onDone'] }) {
  const { c } = useAppTheme();
  const { plant, task, status } = item;
  const isWater = task.type === 'water';
  const late = status === 'overdue';
  const t = tr();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md }}>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push(isWater ? `/verifier/${plant.id}` : `/plante/${plant.id}`)}
        style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md, minWidth: 0 }}>
        <PlantAvatar seed={plant.id} uri={plant.photoUri} size={44} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Txt variant="titleMd" numberOfLines={1}>
            {plant.name}
          </Txt>
          <Txt variant="bodyMd" numberOfLines={1} tint={late && isWater ? c.onStatusOverdueContainer : c.onSurfaceVariant}>
            {late && isWater
              ? `${t.today.plannedAgo(-item.delta)} · ${t.today.actions.water}`
              : `${plant.room} · ${CARE_META[task.type].label}`}
          </Txt>
        </View>
      </Pressable>
      <RoundButton
        icon={isWater ? 'check' : CARE_META[task.type].icon}
        label={t.common.labelValue(CARE_META[task.type].doneLabel, plant.name)}
        variant={isWater ? 'primary' : 'surface'}
        size={44}
        onPress={() => onDone(plant.id, task.type)}
      />
    </View>
  );
}
