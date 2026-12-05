import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, TextInput, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { PlantAvatar } from '@/components/PlantAvatar';
import { EmptyPlants } from '@/components/states';
import { Txt } from '@/components/Txt';
import { Chip, ListGroup, RoundButton, Screen, ThemeToggle } from '@/components/ui';
import { tr } from '@/i18n';
import { CARE_META, effectiveInterval, nextDueOf } from '@/lib/care';
import { diffDays, formatDue, formatInterval } from '@/lib/dates';
import { GUIDES } from '@/lib/guides';
import { normalize, SPECIES } from '@/lib/species';
import type { Plant } from '@/lib/types';
import { useStore } from '@/store/store';
import { useToday } from '@/store/ui';
import { alpha } from '@/theme/colors';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing, typography } from '@/theme/typography';

type Filter = { kind: 'all' } | { kind: 'room'; value: string } | { kind: 'tag'; value: string };

export default function PlantsScreen() {
  const plants = useStore((s) => s.plants);
  const seasonal = useStore((s) => s.settings.seasonalAdjust);
  const compact = useStore((s) => s.settings.compactList);
  const updateSettings = useStore((s) => s.updateSettings);
  const today = useToday();
  const { c } = useAppTheme();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>({ kind: 'all' });
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const t = tr().plants.list;

  const rooms = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of plants) counts.set(p.room, (counts.get(p.room) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [plants]);

  const tags = useMemo(() => [...new Set(plants.flatMap((p) => p.tags))].sort(), [plants]);

  const groups = useMemo(() => {
    const q = normalize(query);
    const visible = plants.filter((p) => {
      if (filter.kind === 'room' && p.room !== filter.value) return false;
      if (filter.kind === 'tag' && !p.tags.includes(filter.value)) return false;
      if (!q) return true;
      return normalize([p.name, p.room, p.location ?? '', ...p.tags].join(' ')).includes(q);
    });
    const byRoom = new Map<string, Plant[]>();
    for (const p of visible) byRoom.set(p.room, [...(byRoom.get(p.room) ?? []), p]);
    const dueKey = (p: Plant) => nextDueOf(p, today, seasonal)?.nextDue ?? '9999';
    return rooms
      .map(([room]) => ({ room, plants: (byRoom.get(room) ?? []).sort((a, b) => (dueKey(a) < dueKey(b) ? -1 : 1)) }))
      .filter((g) => g.plants.length > 0);
  }, [plants, query, filter, rooms, today, seasonal]);

  const isSel = (f: Filter) =>
    f.kind === filter.kind && (f.kind === 'all' || (filter.kind !== 'all' && f.value === filter.value));

  return (
    <Screen gap={spacing.lg}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View>
          <Txt variant="displayLg" accessibilityRole="header">
            {t.title}
          </Txt>
          <Txt variant="bodyMd" color="onSurfaceVariant" tabular>
            {t.summary(plants.length, rooms.length)}
          </Txt>
        </View>
        <View style={{ flexDirection: 'row', gap: spacing.xs }}>
          <ThemeToggle />
          <RoundButton icon="add" label={t.add} variant="primary" onPress={() => router.push('/plante/edit')} />
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <EntryCard icon="book" title={t.catalogue} subtitle={t.catalogueCount(SPECIES.length)} onPress={() => router.push('/catalogue')} />
        <EntryCard icon="school" title={t.guides} subtitle={t.guidesCount(GUIDES.length)} onPress={() => router.push('/guides')} />
      </View>

      {plants.length === 0 ? (
        <EmptyPlants />
      ) : (
        <>
          <View style={{ justifyContent: 'center' }}>
            <View style={{ position: 'absolute', left: 14, zIndex: 1 }} pointerEvents="none">
              <Icon name="search" size={20} color={c.onSurfaceVariant} />
            </View>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={t.searchPlaceholder(plants.length)}
              placeholderTextColor={alpha(c.onSurfaceVariant, 0.8)}
              accessibilityLabel={t.searchLabel}
              returnKeyType="search"
              selectionColor={c.primary}
              style={[
                typography.bodyMd,
                {
                  minHeight: 44,
                  paddingLeft: 42,
                  paddingRight: spacing.md,
                  borderRadius: radius.full,
                  backgroundColor: c.surfaceContainerLow,
                  borderWidth: 1,
                  borderColor: c.outlineVariant,
                  color: c.onSurface,
                },
              ]}
            />
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.xs, paddingRight: spacing.page }} style={{ marginRight: -spacing.page }}>
            <Chip label={t.filterAll(plants.length)} selected={isSel({ kind: 'all' })} onPress={() => setFilter({ kind: 'all' })} />
            {rooms.map(([room, n]) => (
              <Chip key={room} label={`${room} (${n})`} selected={isSel({ kind: 'room', value: room })} onPress={() => setFilter(isSel({ kind: 'room', value: room }) ? { kind: 'all' } : { kind: 'room', value: room })} />
            ))}
            {tags.map((tag) => (
              <Chip key={tag} label={tag} selected={isSel({ kind: 'tag', value: tag })} onPress={() => setFilter(isSel({ kind: 'tag', value: tag }) ? { kind: 'all' } : { kind: 'tag', value: tag })} />
            ))}
          </ScrollView>

          <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginVertical: -spacing.sm }}>
            <Pressable
              accessibilityRole="button"
              onPress={() => updateSettings({ compactList: !compact })}
              hitSlop={8}
              style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs, padding: spacing.xs }}>
              <Icon name={compact ? 'view_comfy' : 'view_compact'} size={16} color={c.onSurfaceVariant} />
              <Txt variant="labelMd" color="onSurfaceVariant">
                {compact ? t.viewComfortable : t.viewCompact}
              </Txt>
            </Pressable>
          </View>

          {groups.length === 0 ? (
            <Txt variant="bodyMd" color="onSurfaceVariant">
              {t.noMatch(query)}
            </Txt>
          ) : null}

          {groups.map((g) => {
            const closed = collapsed[g.room];
            return (
              <View key={g.room} style={{ gap: spacing.sm }}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ expanded: !closed }}
                  onPress={() => setCollapsed({ ...collapsed, [g.room]: !closed })}
                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Txt variant="titleMd" accessibilityRole="header">
                    {g.room}
                  </Txt>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                    <Txt variant="labelMd" color="onSurfaceVariant" tabular>
                      {t.roomCount(g.plants.length)}
                    </Txt>
                    <Icon name={closed ? 'expand_more' : 'expand_less'} size={18} color={c.onSurfaceVariant} />
                  </View>
                </Pressable>
                {!closed ? (
                  <ListGroup>
                    {g.plants.map((p) => (
                      <PlantRow key={p.id} plant={p} today={today} seasonal={seasonal} compact={compact} />
                    ))}
                  </ListGroup>
                ) : null}
              </View>
            );
          })}
        </>
      )}
    </Screen>
  );
}

function EntryCard({ icon, title, subtitle, onPress }: { icon: string; title: string; subtitle: string; onPress: () => void }) {
  const { c } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        borderRadius: radius.xl,
        backgroundColor: c.surfaceContainerLow,
        padding: spacing.md,
        opacity: pressed ? 0.85 : 1,
      })}>
      <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: c.surfaceVariant, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={18} color={c.primary} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Txt variant="titleMd" numberOfLines={1}>
          {title}
        </Txt>
        <Txt variant="labelSm" color="onSurfaceVariant" numberOfLines={1}>
          {subtitle}
        </Txt>
      </View>
    </Pressable>
  );
}

function PlantRow({ plant, today, seasonal, compact }: { plant: Plant; today: string; seasonal: boolean; compact: boolean }) {
  const { c } = useAppTheme();
  const next = nextDueOf(plant, today, seasonal);
  const delta = next ? diffDays(today, next.nextDue) : null;
  const dueColor = delta === null ? c.onSurfaceVariant : delta < 0 ? c.statusOverdue : delta === 0 ? c.primary : c.onSurfaceVariant;
  const water = plant.tasks.find((x) => x.type === 'water' && x.enabled);
  const rhythmTask = water ?? next;
  const t = tr().plants.list;
  const interval = rhythmTask ? formatInterval(effectiveInterval(rhythmTask, today, seasonal)) : '';
  const rhythm = !rhythmTask
    ? t.noReminder
    : rhythmTask.type === 'water'
      ? t.rhythm(interval)
      : t.careRhythm(CARE_META[rhythmTask.type].label, interval);
  const subtitle = `${plant.tags[0] ?? plant.location ?? plant.room} · ${rhythm}`;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/plante/${plant.id}`)}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing.md,
        paddingHorizontal: spacing.md,
        paddingVertical: compact ? spacing.sm : spacing.md,
        backgroundColor: pressed ? c.surfaceContainerLow : 'transparent',
      })}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, flex: 1, minWidth: 0 }}>
        <PlantAvatar seed={plant.id} uri={plant.photoUri} size={compact ? 32 : 48} rounded={compact ? 10 : 16} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Txt variant="titleMd" numberOfLines={1}>
            {plant.name}
          </Txt>
          {!compact ? (
            <Txt variant="bodyMd" color="onSurfaceVariant" numberOfLines={1}>
              {subtitle}
            </Txt>
          ) : null}
        </View>
      </View>
      {next ? (
        <Txt variant="monoMd" tint={dueColor}>
          {formatDue(next.nextDue, today)}
        </Txt>
      ) : null}
    </Pressable>
  );
}
