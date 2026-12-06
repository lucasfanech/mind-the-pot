import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { AdBanner } from '@/components/AdBanner';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Card, Chip, ListGroup, Screen, Section, SectionHeader, ThemeToggle } from '@/components/ui';
import { WeeklyBars } from '@/components/WeeklyBars';
import { tr } from '@/i18n';
import { CARE_META, CARE_TYPES, logTime } from '@/lib/care';
import { formatInterval, formatRelative, formatShort } from '@/lib/dates';
import { journal, learnedRhythms, overview, weekStreak, weeklyCounts } from '@/lib/stats';
import type { CareLog, CareType } from '@/lib/types';
import { useStore } from '@/store/store';
import { useToday } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { fonts, radius, spacing } from '@/theme/typography';

const PAGE = 15;

export default function StatsScreen() {
  const plants = useStore((s) => s.plants);
  const logs = useStore((s) => s.logs);
  const today = useToday();
  const { c } = useAppTheme();
  const [type, setType] = useState<CareType | undefined>();
  const [limit, setLimit] = useState(PAGE);
  const t = tr();

  const o = useMemo(() => overview(logs, today), [logs, today]);
  const weeks = useMemo(() => weeklyCounts(logs, today), [logs, today]);
  const streak = useMemo(() => weekStreak(logs, today), [logs, today]);
  const rhythms = useMemo(() => learnedRhythms(plants), [plants]);
  const entries = useMemo(() => journal(logs, type), [logs, type]);
  const names = useMemo(() => new Map(plants.map((p) => [p.id, p.name])), [plants]);
  const typesLogged = useMemo(() => CARE_TYPES.filter((ct) => logs.some((l) => l.type === ct)), [logs]);

  const delta = o.done - o.donePrev;
  const maxType = Math.max(1, ...o.byType.map((x) => x.count));

  return (
    <Screen gap={spacing.lg}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View>
          <Txt variant="displayLg" accessibilityRole="header">
            {t.stats.title}
          </Txt>
          <Txt variant="bodyMd" color="onSurfaceVariant">
            {t.stats.subtitle}
          </Txt>
        </View>
        <ThemeToggle />
      </View>

      {logs.length === 0 ? (
        <Card variant="low" gap={spacing.sm}>
          <Icon name="insights" size={28} color={c.primary} />
          <Txt variant="titleMd">{t.stats.empty.title}</Txt>
          <Txt variant="bodyMd" color="onSurfaceVariant">
            {t.stats.empty.body}
          </Txt>
        </Card>
      ) : (
        <>
          <Card gap={spacing.xs}>
            <Txt variant="labelMd" color="onSurfaceVariant">
              {t.stats.last30}
            </Txt>
            <Txt style={{ fontFamily: fonts.sansSemiBold, fontSize: 48, lineHeight: 56 }}>{o.done}</Txt>
            <Txt variant="labelMd" tint={delta > 0 ? c.statusDone : c.onSurfaceVariant}>
              {delta === 0 ? t.stats.sameAsBefore : t.stats.vsBefore(delta)}
            </Txt>
          </Card>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
            <StatTile icon="water_drop" label={t.stats.tiles.water} value={o.water} note={t.stats.tiles.waterNote} />
            <StatTile icon="water_saved" label={t.stats.tiles.saved} value={o.saved} note={t.stats.tiles.savedNote} />
            <StatTile icon="calendar_check" label={t.stats.tiles.streak} value={streak} note={t.stats.tiles.streakNote} />
            <StatTile icon="potted_plant" label={t.stats.tiles.plants} value={plants.length} note={t.stats.tiles.remindersNote(plants.reduce((n, p) => n + p.tasks.filter((x) => x.enabled).length, 0))} />
          </View>

          <Section>
            <SectionHeader title={t.stats.perWeek} />
            <Card padding={spacing.md}>
              <WeeklyBars data={weeks} />
            </Card>
          </Section>

          {o.byType.length > 0 ? (
            <Section>
              <SectionHeader title={t.stats.byType} right={<Txt variant="labelMd" color="onSurfaceVariant">{t.stats.days30}</Txt>} />
              <ListGroup>
                {o.byType.map((x) => (
                  <View key={x.type} style={{ padding: spacing.md, gap: spacing.xs }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                      <Icon name={CARE_META[x.type].icon} size={18} color={c.primary} />
                      <Txt variant="bodyMd" style={{ flex: 1 }}>
                        {CARE_META[x.type].label}
                      </Txt>
                      <Txt variant="monoMd">{x.count}</Txt>
                    </View>
                    <View style={{ height: 6, borderRadius: 3, backgroundColor: c.surfaceContainer }}>
                      <View style={{ width: `${(x.count / maxType) * 100}%`, height: 6, borderRadius: 3, backgroundColor: c.primary }} />
                    </View>
                  </View>
                ))}
              </ListGroup>
            </Section>
          ) : null}

          <Section>
            <SectionHeader title={t.stats.rhythms} />
            {rhythms.length === 0 ? (
              <Txt variant="bodyMd" color="onSurfaceVariant">
                {t.stats.rhythmsEmpty}
              </Txt>
            ) : (
              <ListGroup>
                {rhythms.map((r) => (
                  <Pressable
                    key={r.plant.id}
                    accessibilityRole="button"
                    onPress={() => router.push(`/plante/${r.plant.id}`)}
                    style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, backgroundColor: pressed ? c.surfaceContainerLow : 'transparent' })}>
                    <Txt variant="bodyMd" style={{ flex: 1 }} numberOfLines={1}>
                      {r.plant.name}
                    </Txt>
                    <Txt variant="monoMd" color="onSurfaceVariant">
                      {formatInterval(r.base)}
                    </Txt>
                    <Icon name="arrow_forward" size={14} color={c.onSurfaceVariant} />
                    <Txt variant="monoMd" tint={c.primary}>
                      {formatInterval(r.current)}
                    </Txt>
                  </Pressable>
                ))}
              </ListGroup>
            )}
          </Section>

          <AdBanner />

          <Section>
            <SectionHeader title={t.stats.journal} right={<Txt variant="labelMd" color="onSurfaceVariant">{t.stats.entries(entries.length)}</Txt>} />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.xs, paddingRight: spacing.page }} style={{ marginRight: -spacing.page }}>
              <Chip label={t.stats.all} selected={!type} onPress={() => { setType(undefined); setLimit(PAGE); }} />
              {typesLogged.map((ct) => (
                <Chip key={ct} label={CARE_META[ct].label} icon={CARE_META[ct].icon} selected={type === ct} onPress={() => { setType(type === ct ? undefined : ct); setLimit(PAGE); }} />
              ))}
            </ScrollView>
            <ListGroup>
              {entries.slice(0, limit).map((l) => (
                <JournalRow key={l.id} log={l} plantName={names.get(l.plantId) ?? t.stats.deletedPlant} today={today} />
              ))}
            </ListGroup>
            {entries.length > limit ? (
              <Pressable accessibilityRole="button" onPress={() => setLimit(limit + PAGE)} style={{ alignSelf: 'center', padding: spacing.sm }}>
                <Txt variant="labelLg" color="primary">
                  {t.stats.seeMore(entries.length - limit)}
                </Txt>
              </Pressable>
            ) : null}
          </Section>
        </>
      )}
    </Screen>
  );
}

function StatTile({ icon, label, value, note }: { icon: string; label: string; value: number; note: string }) {
  const { c } = useAppTheme();
  return (
    <View style={{ width: '48.5%', flexGrow: 1, borderRadius: radius.xl, backgroundColor: c.surfaceContainerLow, padding: spacing.md, gap: 2 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
        <Icon name={icon} size={16} color={c.primary} />
        <Txt variant="labelMd" color="onSurfaceVariant" numberOfLines={1} style={{ flex: 1 }}>
          {label}
        </Txt>
      </View>
      <Txt style={{ fontFamily: fonts.sansSemiBold, fontSize: 28, lineHeight: 34 }}>{value}</Txt>
      <Txt variant="labelSm" color="onSurfaceVariant" numberOfLines={1}>
        {note}
      </Txt>
    </View>
  );
}

function JournalRow({ log, plantName, today }: { log: CareLog; plantName: string; today: string }) {
  const { c } = useAppTheme();
  const done = log.kind === 'done';
  const time = logTime(log);
  const t = tr();
  const rel = formatRelative(log.date, today);
  const when = rel === t.dates.today || rel === t.dates.yesterday ? rel : formatShort(log.date);
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(`/plante/${log.plantId}`)}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, backgroundColor: pressed ? c.surfaceContainerLow : 'transparent' })}>
      <Icon name={done ? CARE_META[log.type].icon : 'snooze'} size={18} color={done ? c.statusDone : c.statusPostponed} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Txt variant="bodyMd" numberOfLines={1}>
          {plantName}
        </Txt>
        <Txt variant="labelMd" color="onSurfaceVariant" numberOfLines={1}>
          {done ? CARE_META[log.type].doneLabel : `${t.stats.snoozed(log.snoozeDays ?? 0)}${log.note ? ` · ${log.note}` : ''}`}
          {done && log.note ? ` · ${log.note}` : ''}
        </Txt>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Txt variant="labelMd" color="onSurfaceVariant">
          {when}
        </Txt>
        {time ? (
          <Txt variant="labelSm" color="onSurfaceVariant" tabular>
            {time}
          </Txt>
        ) : null}
      </View>
    </Pressable>
  );
}
