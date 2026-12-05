import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Card, Dot, ListGroup, RoundButton, Screen, Section, Segmented, ThemeToggle, useTone, type Tone } from '@/components/ui';
import { CARE_META, calendarEntries, sortCalendarEntries, type CalendarEntry, type CalendarStatus } from '@/lib/care';
import { addDays, formatLong, formatMonthYear, fromKey, startOfWeek, toKey, type DayKey } from '@/lib/dates';
import { useStore } from '@/store/store';
import { useToday } from '@/store/ui';
import { alpha } from '@/theme/colors';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

const WEEK_LETTERS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const STATUS_LABEL: Record<CalendarStatus, string> = { todo: 'À faire', overdue: 'En retard', postponed: 'Reporté', done: 'Fait' };
const STATUS_TONE: Record<CalendarStatus, Tone> = { todo: 'todo', overdue: 'overdue', postponed: 'postponed', done: 'done' };

function useStatusColor() {
  const { c } = useAppTheme();
  return (s: CalendarStatus) => (s === 'todo' ? c.primary : s === 'overdue' ? c.statusOverdue : s === 'postponed' ? c.statusPostponed : c.statusDone);
}

export default function CalendarScreen() {
  const today = useToday();
  const plants = useStore((s) => s.plants);
  const logs = useStore((s) => s.logs);
  const seasonal = useStore((s) => s.settings.seasonalAdjust);
  const [mode, setMode] = useState<'month' | 'week'>('month');
  const [selected, setSelected] = useState<DayKey>(today);
  const [cursor, setCursor] = useState(() => {
    const d = fromKey(today);
    return { year: d.getFullYear(), month: d.getMonth() };
  });
  const [weekStart, setWeekStart] = useState(() => startOfWeek(today));

  const monthStart = toKey(new Date(cursor.year, cursor.month, 1));
  const gridStart = startOfWeek(monthStart);
  const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();
  const gridLen = Math.ceil((daysInMonth + (fromKey(monthStart).getDay() + 6) % 7) / 7) * 7;
  const rangeStart = mode === 'month' ? gridStart : weekStart;
  const rangeEnd = mode === 'month' ? addDays(gridStart, gridLen - 1) : addDays(weekStart, 6);

  const entries = useMemo(
    () => calendarEntries(plants, logs, rangeStart, rangeEnd, today, seasonal),
    [plants, logs, rangeStart, rangeEnd, today, seasonal],
  );

  const shiftMonth = (delta: number) => {
    const d = new Date(cursor.year, cursor.month + delta, 1);
    setCursor({ year: d.getFullYear(), month: d.getMonth() });
    setSelected(toKey(d));
  };
  const shiftWeek = (delta: number) => {
    const w = addDays(weekStart, delta * 7);
    setWeekStart(w);
    setSelected(w);
  };

  const headerLabel = mode === 'month' ? formatMonthYear(cursor.year, cursor.month) : formatMonthYear(fromKey(weekStart).getFullYear(), fromKey(weekStart).getMonth());
  const dayList = sortCalendarEntries(entries.get(selected) ?? []);

  return (
    <Screen gap={spacing.lg}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View>
          <Txt variant="labelMd" color="onSurfaceVariant">
            {headerLabel}
          </Txt>
          <Txt variant="displayLg" accessibilityRole="header">
            Calendrier
          </Txt>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
          <ThemeToggle />
          <Segmented
            value={mode}
            onChange={(m) => {
              setMode(m);
              if (m === 'week') setWeekStart(startOfWeek(selected));
            }}
            options={[
              { value: 'month', label: 'Mois' },
              { value: 'week', label: 'Sem.' },
            ]}
          />
        </View>
      </View>

      <Card radiusSize="xxl" padding={spacing.md} gap={spacing.sm}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <RoundButton icon="chevron_left" label={mode === 'month' ? 'Mois précédent' : 'Semaine précédente'} variant="plain" size={32} onPress={() => (mode === 'month' ? shiftMonth(-1) : shiftWeek(-1))} />
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              const d = fromKey(today);
              setCursor({ year: d.getFullYear(), month: d.getMonth() });
              setWeekStart(startOfWeek(today));
              setSelected(today);
            }}>
            <Txt variant="labelLg">{mode === 'month' ? headerLabel : `Semaine du ${formatLong(weekStart).toLowerCase()}`}</Txt>
          </Pressable>
          <RoundButton icon="chevron_right" label={mode === 'month' ? 'Mois suivant' : 'Semaine suivante'} variant="plain" size={32} onPress={() => (mode === 'month' ? shiftMonth(1) : shiftWeek(1))} />
        </View>

        <View style={{ flexDirection: 'row' }}>
          {WEEK_LETTERS.map((l, i) => (
            <Txt key={i} variant="labelSm" color="onSurfaceVariant" center style={{ flex: 1 }}>
              {l}
            </Txt>
          ))}
        </View>

        {/* Une ligne par semaine : des cellules à 100/7 % avec flexWrap débordent à l'arrondi. */}
        <View style={{ gap: spacing.xs }}>
          {Array.from({ length: mode === 'month' ? gridLen / 7 : 1 }, (_, w) => (
            <View key={w} style={{ flexDirection: 'row' }}>
              {Array.from({ length: 7 }, (_, d) => {
                const day = addDays(rangeStart, w * 7 + d);
                const outside = mode === 'month' && fromKey(day).getMonth() !== cursor.month;
                return (
                  <DayCell
                    key={day}
                    day={day}
                    today={today}
                    selected={selected === day}
                    outside={outside}
                    entries={entries.get(day) ?? []}
                    onPress={() => setSelected(day)}
                  />
                );
              })}
            </View>
          ))}
        </View>

        <Legend />
      </Card>

      {mode === 'month' ? (
        <DayBreakdown day={selected} list={dayList} />
      ) : (
        Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)).map((day) => (
          <DayBreakdown key={day} day={day} list={sortCalendarEntries(entries.get(day) ?? [])} compactEmpty />
        ))
      )}
    </Screen>
  );
}

function DayCell({ day, today, selected, outside, entries, onPress }: { day: DayKey; today: DayKey; selected: boolean; outside: boolean; entries: CalendarEntry[]; onPress: () => void }) {
  const { c } = useAppTheme();
  const color = useStatusColor();
  const isToday = day === today;
  const statuses = [...new Set(sortCalendarEntries(entries).map((e) => e.status))].slice(0, 3);
  const fg = isToday ? c.onPrimary : outside ? alpha(c.onSurfaceVariant, 0.6) : c.onSurface;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={`${formatLong(day)}${entries.length ? `, ${entries.length} soin${entries.length > 1 ? 's' : ''}` : ''}`}
      onPress={onPress}
      style={{ flex: 1, alignItems: 'center' }}>
      <View
        style={{
          width: 40,
          minHeight: 40,
          paddingVertical: 4,
          alignItems: 'center',
          borderRadius: radius.lg,
          backgroundColor: isToday ? c.primary : 'transparent',
          borderWidth: selected && !isToday ? 1.5 : 0,
          borderColor: c.primary,
          gap: 3,
        }}>
        <Txt variant="monoMd" tint={fg}>
          {fromKey(day).getDate()}
        </Txt>
        <View style={{ flexDirection: 'row', gap: 2, height: 6 }}>
          {statuses.map((s) => (
            <Dot key={s} color={isToday ? c.onPrimary : color(s)} />
          ))}
        </View>
      </View>
    </Pressable>
  );
}

function Legend() {
  const { c, dark } = useAppTheme();
  const color = useStatusColor();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: spacing.xs, paddingTop: spacing.sm, borderTopWidth: 1, borderTopColor: dark ? c.outlineVariant : alpha(c.outlineVariant, 0.4) }}>
      {(['todo', 'overdue', 'postponed', 'done'] as CalendarStatus[]).map((s) => (
        <View key={s} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Dot color={color(s)} size={8} />
          <Txt variant="labelSm" color="onSurfaceVariant">
            {s === 'overdue' ? 'Retard' : STATUS_LABEL[s]}
          </Txt>
        </View>
      ))}
    </View>
  );
}

function StatusPill({ status }: { status: CalendarStatus }) {
  const t = useTone(STATUS_TONE[status]);
  return (
    <View style={{ paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radius.full, backgroundColor: t.bg }}>
      <Txt variant="labelSm" tint={t.fg}>
        {STATUS_LABEL[status]}
      </Txt>
    </View>
  );
}

function DayBreakdown({ day, list, compactEmpty }: { day: DayKey; list: CalendarEntry[]; compactEmpty?: boolean }) {
  const { c } = useAppTheme();
  const color = useStatusColor();
  if (compactEmpty && list.length === 0) {
    return (
      <Txt variant="labelMd" color="onSurfaceVariant">
        {formatLong(day)} · rien de prévu
      </Txt>
    );
  }
  return (
    <Section>
      <Txt variant="titleMd" accessibilityRole="header">
        {formatLong(day)} · {list.length} soin{list.length > 1 ? 's' : ''}
      </Txt>
      {list.length === 0 ? (
        <Txt variant="bodyMd" color="onSurfaceVariant">
          Journée calme : aucun soin prévu.
        </Txt>
      ) : (
        <ListGroup>
          {list.map((e) => (
            <Pressable
              key={`${e.plantId}-${e.type}-${e.status}`}
              accessibilityRole="button"
              onPress={() => router.push(`/plante/${e.plantId}`)}
              style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.md, gap: spacing.sm, backgroundColor: pressed ? c.surfaceContainerLow : 'transparent' })}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flex: 1 }}>
                <Icon name={CARE_META[e.type].icon} size={18} color={color(e.status)} />
                <Txt variant="bodyLg" numberOfLines={1} style={{ flex: 1 }}>
                  {e.plantName}
                </Txt>
              </View>
              <StatusPill status={e.status} />
            </Pressable>
          ))}
        </ListGroup>
      )}
    </Section>
  );
}
