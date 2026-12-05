import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Pressable, View } from 'react-native';

import { useCareActions } from '@/components/care';
import { Icon } from '@/components/Icon';
import { PlantAvatar } from '@/components/PlantAvatar';
import { Txt } from '@/components/Txt';
import { Button, Card, RoundButton, Screen, ThemeToggle, TopBar } from '@/components/ui';
import { tr } from '@/i18n';
import { defaultSnoozeDays, dueItems, effectiveInterval, snoozeTask } from '@/lib/care';
import { diffDays, formatInterval, formatTime } from '@/lib/dates';
import { usePlant, useStore } from '@/store/store';
import { useToday } from '@/store/ui';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing } from '@/theme/typography';

type Feedback = { kind: 'snoozed' | 'done'; text: string } | null;

/** Ce que l'écran explique avant le geste, figé ensuite pour ne pas changer sous les yeux. */
interface Hint {
  snoozeDays: number;
  currentEff: number;
  nextEff: number;
  baseInterval: number;
  since: number | null;
  /** Vérification faite avant l'échéance prévue. */
  early: boolean;
  /** Jours restants avant l'échéance prévue (vérification en avance). */
  plannedIn: number;
}

const ADVANCE_MS = 1800;

export default function SoilCheckScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const plant = usePlant(id);
  const today = useToday();
  const settings = useStore((s) => s.settings);
  const { c } = useAppTheme();
  const { markDone, postpone } = useCareActions();
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [frozen, setFrozen] = useState<Hint | null>(null);
  const busy = useRef(false);
  const advance = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const t = tr();

  // Quitter l'écran avant l'enchaînement ne doit pas déclencher un second retour.
  useEffect(() => () => clearTimeout(advance.current), []);

  // Les autres plantes à vérifier aujourd'hui, figées à l'ouverture pour enchaîner sans détour.
  const queue = useMemo(
    () =>
      dueItems(useStore.getState().plants, today, settings.seasonalAdjust)
        .filter((i) => i.task.type === 'water' && i.plant.id !== id)
        .map((i) => i.plant.id),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [id],
  );

  const task = plant?.tasks.find((x) => x.type === 'water');

  if (!plant || !task) {
    return (
      <Screen>
        <TopBar left={<RoundButton icon="arrow_back" label={t.common.back} onPress={() => router.back()} />} />
        <Txt variant="bodyLg" color="onSurfaceVariant">
          {t.check.noWaterTask}
        </Txt>
      </Screen>
    );
  }

  const seasonal = settings.seasonalAdjust;
  const preview = snoozeTask(task, today, defaultSnoozeDays(task, today, seasonal));
  const live: Hint = {
    snoozeDays: diffDays(today, preview.nextDue),
    currentEff: effectiveInterval(task, today, seasonal),
    nextEff: effectiveInterval(preview, today, seasonal),
    baseInterval: task.interval,
    since: task.lastDone ? diffDays(task.lastDone, today) : null,
    early: diffDays(today, task.nextDue) > 0,
    plannedIn: diffDays(today, task.nextDue),
  };
  const { snoozeDays, currentEff, nextEff, baseInterval, since, early, plannedIn } = frozen ?? live;
  const moistHint = early
    ? snoozeDays === plannedIn
      ? t.check.moist.earlyAsPlanned(snoozeDays)
      : t.check.moist.earlySooner(snoozeDays, plannedIn)
    : nextEff !== currentEff
      ? t.check.moist.lengthen(formatInterval(nextEff))
      : t.check.moist.snooze(snoozeDays);
  // Une vérification en avance (depuis la fiche) n'enchaîne pas sur les plantes du jour.
  const showQueue = queue.length > 0 && !early;

  const goNext = () => {
    advance.current = setTimeout(() => {
      const next = showQueue ? queue.find((pid) => pid !== id) : undefined;
      if (next) router.replace(`/verifier/${next}`);
      else router.back();
    }, ADVANCE_MS);
  };

  const water = () => {
    if (busy.current) return;
    busy.current = true;
    setFrozen(live);
    markDone(plant.id, 'water', { toast: false });
    const after = useStore.getState().plants.find((p) => p.id === plant.id)?.tasks.find((x) => x.type === 'water');
    const f = tr().check.feedback;
    setFeedback({ kind: 'done', text: after ? f.wateredNext(diffDays(today, after.nextDue)) : f.watered });
    goNext();
  };

  const snooze = (days?: number) => {
    if (busy.current) return;
    busy.current = true;
    setFrozen(live);
    const res = postpone(plant.id, 'water', days, { toast: false });
    if (res) {
      const f = tr().check.feedback;
      setFeedback({
        kind: 'snoozed',
        text:
          res.intervalAfter !== res.intervalBefore
            ? f.snoozedNewInterval(res.days, formatInterval(res.intervalAfter))
            : f.snoozedSameInterval(res.days, formatInterval(res.intervalAfter)),
      });
    }
    goNext();
  };

  const cancel = () => {
    clearTimeout(advance.current);
    useStore.getState().undo();
    setFeedback(null);
    setFrozen(null);
    busy.current = false;
  };

  const otherDelay = () => {
    const ct = tr().check;
    Alert.alert(ct.delayTitle, undefined, [
      { text: ct.delayDays(1), onPress: () => snooze(1) },
      { text: ct.delayDays(5), onPress: () => snooze(5) },
      { text: ct.delayDays(7), onPress: () => snooze(7) },
    ], { cancelable: true });
  };

  const tone = feedback?.kind === 'done'
    ? { bg: c.statusDoneContainer, fg: c.onStatusDoneContainer, icon: 'check_circle' }
    : { bg: c.statusPostponedContainer, fg: c.onStatusPostponedContainer, icon: 'snooze' };

  return (
    <Screen scroll={false} gap={spacing.lg} contentContainerStyle={{ justifyContent: 'space-between' }}>
      <TopBar
        left={<RoundButton icon="arrow_back" label={t.check.backToToday} onPress={() => router.back()} />}
        right={<ThemeToggle />}
      />
      <View style={{ gap: spacing.lg, flex: 1, justifyContent: 'center' }}>
        {showQueue ? (
          <View style={{ borderRadius: radius.xl, backgroundColor: c.surfaceContainerLow, borderWidth: 1, borderColor: c.outlineVariant, padding: spacing.md, flexDirection: 'row', gap: spacing.md }}>
            <Image source={require('@/assets/images/icon.png')} style={{ width: 36, height: 36, borderRadius: radius.sm }} />
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Txt variant="labelLg">Mind the Pot · {formatTime(settings.notifHour, settings.notifMinute)}</Txt>
                <Txt variant="labelSm" color="onSurfaceVariant">
                  {t.dates.today}
                </Txt>
              </View>
              <Txt variant="bodyMd" color="onSurfaceVariant">
                {t.care.notif.checkMany(plant.name, queue.length)}
              </Txt>
            </View>
          </View>
        ) : null}

        <Card radiusSize="xxl" gap={spacing.lg}>
          <Pressable onPress={() => router.push(`/plante/${plant.id}`)} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <PlantAvatar seed={plant.id} uri={plant.photoUri} size={64} rounded={20} />
            <View style={{ flex: 1 }}>
              <Txt variant="headlineMd">{plant.name}</Txt>
              <Txt variant="bodyMd" color="onSurfaceVariant">
                {plant.room} · {since === null ? t.check.lastWateredUnknown : since === 0 ? t.check.wateredToday : t.check.lastWateredAgo(since)}
              </Txt>
            </View>
          </Pressable>
          <View style={{ borderRadius: radius.lg, backgroundColor: c.surfaceContainerLow, padding: spacing.md, gap: spacing.xs }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
              <Icon name="touch_app" size={18} color={c.primary} />
              <Txt variant="labelLg" color="primary" style={{ flex: 1 }}>
                {t.check.soilQuestion}
              </Txt>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel={t.check.guideA11y}
                hitSlop={10}
                onPress={() => router.push({ pathname: '/guides/[id]', params: { id: 'verifier-terre' } })}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                <Icon name="book" size={14} color={c.onSurfaceVariant} />
                <Txt variant="labelSm" color="onSurfaceVariant" style={{ textDecorationLine: 'underline' }}>
                  {t.check.guideLink}
                </Txt>
              </Pressable>
            </View>
            <Txt variant="bodyMd" color="onSurfaceVariant">
              {moistHint}
            </Txt>
            <Txt variant="labelSm" color="onSurfaceVariant">
              {t.check.currentRhythm(formatInterval(currentEff), currentEff !== baseInterval)}
            </Txt>
          </View>
          {feedback ? (
            <View accessibilityLiveRegion="polite" style={{ borderRadius: radius.lg, backgroundColor: tone.bg, padding: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
              <Icon name={tone.icon} size={20} color={tone.fg} />
              <Txt variant="bodyMd" tint={tone.fg} style={{ flex: 1 }}>
                {feedback.text}
              </Txt>
              <Pressable accessibilityRole="button" onPress={cancel} hitSlop={12}>
                <Txt variant="labelLg" tint={tone.fg} style={{ textDecorationLine: 'underline' }}>
                  {t.common.undo}
                </Txt>
              </Pressable>
            </View>
          ) : null}
        </Card>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Button label={t.check.water} icon="water_drop" onPress={water} disabled={!!feedback} />
        <Button label={early ? t.check.moistEarly(snoozeDays) : t.check.moistSnooze(snoozeDays)} icon="snooze" variant="outline" onPress={() => snooze()} disabled={!!feedback} />
        <Pressable accessibilityRole="button" onPress={otherDelay} disabled={!!feedback} style={{ alignSelf: 'center', padding: spacing.xs }}>
          <Txt variant="labelMd" color="onSurfaceVariant">
            {t.check.otherDelay}
          </Txt>
        </Pressable>
      </View>
    </Screen>
  );
}
