
export type NotificationCategory =
  | "TASK"
  | "PROJECT"
  | "TEAM"
  | "MEETING"
  | "SYSTEM";

export type NotificationPriority =
  | "LOW"
  | "MEDIUM"
  | "HIGH";

export type NotificationTab =
  | "ALL"
  | "UNREAD"
  | "READ";

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  priority: NotificationPriority;
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
  actor?: string;
}

export interface NotificationPreferences {
  emailNotifications: boolean;
  pushNotifications: boolean;
  taskUpdates: boolean;
  projectUpdates: boolean;
  teamUpdates: boolean;
  meetingReminders: boolean;
  systemAlerts: boolean;
}

export type CreateNotificationInput = Omit<
  AppNotification,
  "id" | "createdAt" | "isRead"
>;
