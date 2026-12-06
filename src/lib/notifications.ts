import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

import { tr } from '../i18n/index.ts';
import { eveningNotificationBody, groupedNotificationBody, plantsDueOn } from './care';
import { addDays, fromKey, todayKey } from './dates';
import type { Plant, Settings } from './types';

export const CHANNEL_ID = 'daily-check';
const DAYS_AHEAD = 7;

export function configureNotifications() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

async function ensureChannel() {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: tr().care.notif.channelName,
    description: tr().care.notif.channelDescription,
    importance: AndroidImportance.DEFAULT,
    lightColor: '#1B5E5A',
  });
}

export async function hasPermission(): Promise<boolean> {
  const { granted } = await Notifications.getPermissionsAsync();
  return granted;
}

export async function requestPermission(): Promise<boolean> {
  await ensureChannel();
  if (await hasPermission()) return true;
  const { granted } = await Notifications.requestPermissionsAsync();
  return granted;
}

/**
 * Une seule notification par jour, à l'heure choisie, qui regroupe toutes les plantes à regarder.
 * Le contenu est calculé pour les 7 prochains jours et reprogrammé à chaque changement.
 * Rappel du soir (facultatif) : reprogrammé lui aussi à chaque soin, il disparaît dès que
 * tout est fait pour la journée.
 */
export async function rescheduleDaily(plants: Plant[], settings: Settings): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
  if (!settings.notificationsEnabled || plants.length === 0) return;
  if (!(await hasPermission())) return;
  await ensureChannel();

  const now = new Date();
  const today = todayKey(now);
  for (let i = 0; i < DAYS_AHEAD; i++) {
    const day = addDays(today, i);
    const when = fromKey(day);
    when.setHours(settings.notifHour, settings.notifMinute, 0, 0);

    const due = plantsDueOn(plants, day, settings.seasonalAdjust);
    const body = groupedNotificationBody(due);
    if (!body) continue;
    const firstWater = due.find((d) => d.types.includes('water'));
    const url = firstWater ? `/verifier/${firstWater.plant.id}` : '/';
    if (when.getTime() > now.getTime() + 30_000) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: due.length > 1 ? tr().care.notif.morningTitleMany(due.length) : tr().care.notif.morningTitle,
          body,
          data: { url },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: when,
          channelId: CHANNEL_ID,
        },
      });
    }

    const evening = fromKey(day);
    evening.setHours(settings.eveningHour, 0, 0, 0);
    const eveningBody = eveningNotificationBody(due);
    if (settings.eveningReminder && eveningBody && evening.getTime() > when.getTime() && evening.getTime() > now.getTime() + 30_000) {
      await Notifications.scheduleNotificationAsync({
        content: { title: tr().care.notif.eveningTitle, body: eveningBody, data: { url } },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: evening,
          channelId: CHANNEL_ID,
        },
      });
    }
  }
}
