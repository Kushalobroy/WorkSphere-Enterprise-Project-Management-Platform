
import { mockNotifications, defaultNotificationPreferences } from "../data/mockNotifications";

import type {
  AppNotification,
  NotificationPreferences,
} from "../types/notification.types";

const NOTIFICATION_KEY = "worksphere_notifications";
const PREFERENCES_KEY = "worksphere_notification_preferences";

export function getInitialNotifications(): AppNotification[] {
  try {
    const stored = localStorage.getItem(NOTIFICATION_KEY);

    if (!stored) return mockNotifications;

    const parsed: unknown = JSON.parse(stored);

    return Array.isArray(parsed)
      ? parsed as AppNotification[]
      : mockNotifications;
  } catch {
    return mockNotifications;
  }
}

export function saveNotifications(
  notifications: AppNotification[]
): void {
  try {
    localStorage.setItem(
      NOTIFICATION_KEY,
      JSON.stringify(notifications)
    );
  } catch (error) {
    console.error("Unable to save notifications:", error);
  }
}

export function getInitialPreferences(): NotificationPreferences {
  try {
    const stored = localStorage.getItem(PREFERENCES_KEY);

    if (!stored) return defaultNotificationPreferences;

    const parsed = JSON.parse(stored);

    return {
      ...defaultNotificationPreferences,
      ...parsed,
    };
  } catch {
    return defaultNotificationPreferences;
  }
}

export function savePreferences(
  preferences: NotificationPreferences
): void {
  try {
    localStorage.setItem(
      PREFERENCES_KEY,
      JSON.stringify(preferences)
    );
  } catch (error) {
    console.error("Unable to save notification preferences:", error);
  }
}
