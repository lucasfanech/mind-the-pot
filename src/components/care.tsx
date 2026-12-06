import * as Haptics from 'expo-haptics';
import { useCallback } from 'react';

import { tr } from '@/i18n';
import { CARE_META, effectiveInterval } from '@/lib/care';
import { diffDays, formatInterval, todayKey } from '@/lib/dates';
import type { CareTask, CareType } from '@/lib/types';
import { useStore } from '@/store/store';
import { useUi } from '@/store/ui';

// Conseil et verbe court de chaque soin : `tr().today.hints[type]`, `tr().today.actions[type]`.

/** Actions de soin avec retour haptique et, sauf `toast: false`, toast d'annulation. */
export function useCareActions() {
  const complete = useStore((s) => s.complete);
  const snooze = useStore((s) => s.snooze);
  const undo = useStore((s) => s.undo);
  const showToast = useUi((s) => s.showToast);

  const markDone = useCallback(
    (plantId: string, type: CareType, opts?: { toast?: boolean }) => {
      complete(plantId, type);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      const t = tr();
      const s = useStore.getState();
      const plant = s.plants.find((p) => p.id === plantId);
      const task = plant?.tasks.find((x) => x.type === type);
      const msg = plant && task ? t.today.toast.doneNext(CARE_META[type].doneLabel, diffDays(todayKey(), task.nextDue)) : t.today.toast.done;
      if (opts?.toast !== false) showToast(msg, { label: t.common.undo, onPress: undo });
    },
    [complete, showToast, undo],
  );

  const postpone = useCallback(
    (plantId: string, type: CareType, days?: number, opts?: { toast?: boolean }) => {
      const res = snooze(plantId, type, days);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      if (!res) return null;
      const t = tr();
      const adjusted = res.intervalAfter !== res.intervalBefore ? formatInterval(res.intervalAfter) : undefined;
      const msg = type === 'water' ? t.today.toast.snoozedWater(res.days, adjusted) : t.today.toast.snoozed(res.days, adjusted);
      if (opts?.toast !== false) showToast(msg, { label: t.common.undo, onPress: undo });
      return res;
    },
    [snooze, showToast, undo],
  );

  return { markDone, postpone };
}

export function rhythmLabel(task: CareTask, today: string, seasonal: boolean): string {
  return tr().today.rhythm(formatInterval(effectiveInterval(task, today, seasonal)));
}
