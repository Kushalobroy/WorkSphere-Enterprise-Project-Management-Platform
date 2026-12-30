
import { createContext } from "react";
import type {
  AppNotification,
  NotificationCategory,
  NotificationPreferences,
  NotificationTab,
} from "../types/notification.types";

export interface NotificationsContextValue {
  notifications: AppNotification[];
  filteredNotifications: AppNotification[];
  preferences: NotificationPreferences;

  activeTab: NotificationTab;
  setActiveTab: (tab: NotificationTab) => void;

  search: string;
  setSearch: (value: string) => void;

  category: "ALL" | NotificationCategory;
  setCategory: (value: "ALL" | NotificationCategory) => void;

  unreadCount: number;
  readCount: number;
  allCount: number;

  markAsRead: (id: string) => void;
  markAsUnread: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
  clearReadNotifications: () => void;

  addNotification: (
    notification: Omit<
      AppNotification,
      "id" | "createdAt" | "isRead"
    >
  ) => void;

  updatePreferences: (
    preferences: Partial<NotificationPreferences>
  ) => void;
}

export const NotificationsContext =
  createContext<NotificationsContextValue | null>(null);
