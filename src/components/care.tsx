import * as Haptics from 'expo-haptics';
import { useCallback } from 'react';

import { CARE_META, effectiveInterval } from '@/lib/care';
import { diffDays, formatInterval, todayKey } from '@/lib/dates';
import type { CareTask, CareType } from '@/lib/types';
import { useStore } from '@/store/store';
import { useUi } from '@/store/ui';

export const CARE_HINT: Record<CareType, string> = {
  water: 'Vérifie la terre sur 2 cm : si elle est sèche au toucher, arrose doucement.',
  mist: "Brumise le feuillage le matin, avec une eau à température ambiante.",
  fertilize: "Ajoute l'engrais à l'eau d'arrosage, à demi-dose si tu hésites.",
  rotate: "Tourne le pot d'un quart de tour pour que la plante pousse droit.",
  prune: 'Retire les feuilles sèches ou abîmées avec des ciseaux propres.',
  repot: 'Passe à un pot 2 à 3 cm plus grand, avec un terreau frais.',
  harvest: "Cueille ce qui est mûr, de préférence le matin : la plante continue de produire.",
};

/** Verbe court affiché dans les listes ("Vérifier la terre", "Brumiser"…). */
export const CARE_ACTION: Record<CareType, string> = {
  water: 'Vérifier la terre',
  mist: 'Brumiser',
  fertilize: 'Engrais',
  rotate: 'Tourner le pot',
  prune: 'Tailler',
  repot: 'Rempoter',
  harvest: 'Récolter',
};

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
      const s = useStore.getState();
      const plant = s.plants.find((p) => p.id === plantId);
      const task = plant?.tasks.find((t) => t.type === type);
      let msg = 'Soin enregistré · Rythme gardé';
      if (plant && task) {
        const n = diffDays(todayKey(), task.nextDue);
        msg = `${CARE_META[type].doneLabel} · prochain rappel dans ${n} j`;
      }
      if (opts?.toast !== false) showToast(msg, { label: 'Annuler', onPress: undo });
    },
    [complete, showToast, undo],
  );

  const postpone = useCallback(
    (plantId: string, type: CareType, days?: number, opts?: { toast?: boolean }) => {
      const res = snooze(plantId, type, days);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      if (!res) return null;
      const adjusted =
        res.intervalAfter !== res.intervalBefore ? ` (rythme ajusté à ${formatInterval(res.intervalAfter)})` : '';
      const msg =
        type === 'water'
          ? `Compris, on laisse la terre respirer. Prochaine vérif dans ${res.days} j${adjusted}.`
          : `Reporté de ${res.days} j${adjusted}.`;
      if (opts?.toast !== false) showToast(msg, { label: 'Annuler', onPress: undo });
      return res;
    },
    [snooze, showToast, undo],
  );

  return { markDone, postpone };
}

export function rhythmLabel(task: CareTask, today: string, seasonal: boolean): string {
  return `Rythme ${formatInterval(effectiveInterval(task, today, seasonal))}`;
}
