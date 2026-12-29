
import { useCallback, useEffect, useMemo, useState } from "react";

import type {
  AppNotification,
  CreateNotificationInput,
  NotificationCategory,
  NotificationPreferences,
  NotificationTab,
} from "../types/notification.types";

import {
  getInitialNotifications,
  getInitialPreferences,
  saveNotifications,
  savePreferences,
} from "../services/notificationService";

export default function useNotifications() {
  const [notifications, setNotifications] = useState<AppNotification[]>(
    getInitialNotifications
  );

  const [preferences, setPreferences] =
    useState<NotificationPreferences>(getInitialPreferences);

  const [activeTab, setActiveTab] = useState<NotificationTab>("ALL");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<NotificationCategory | "ALL">(
    "ALL"
  );

  // Persist notifications whenever they change.
  useEffect(() => {
    saveNotifications(notifications);
  }, [notifications]);

  // Persist preferences whenever they change.
  useEffect(() => {
    savePreferences(preferences);
  }, [preferences]);

  // Notification counts.
  const unreadCount = useMemo(
    () => notifications.filter((notification) => !notification.isRead).length,
    [notifications]
  );

  const readCount = useMemo(
    () => notifications.filter((notification) => notification.isRead).length,
    [notifications]
  );

  const allCount = notifications.length;

  // Mark one notification as read.
  const markAsRead = useCallback((id: string) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  }, []);

  // Mark one notification as unread.
  const markAsUnread = useCallback((id: string) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: false }
          : notification
      )
    );
  }, []);

  // Mark all notifications as read.
  const markAllAsRead = useCallback(() => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        isRead: true,
      }))
    );
  }, []);

  // Delete one notification.
  const deleteNotification = useCallback((id: string) => {
    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== id)
    );
  }, []);

  // Clear all read notifications.
  const clearReadNotifications = useCallback(() => {
    setNotifications((previous) =>
      previous.filter((notification) => !notification.isRead)
    );
  }, []);

  // Create a new notification.
  const addNotification = useCallback(
    (input: CreateNotificationInput) => {
      const newNotification: AppNotification = {
        ...input,
        id: crypto.randomUUID(),
        isRead: false,
        createdAt: new Date().toISOString(),
      };

      setNotifications((previous) => [
        newNotification,
        ...previous,
      ]);

      return newNotification;
    },
    []
  );

  // Update notification preferences.
  const updatePreferences = useCallback(
    (updatedPreferences: NotificationPreferences) => {
      setPreferences(updatedPreferences);
    },
    []
  );

  // Filter notifications by tab, category and search.
  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const matchesTab =
        activeTab === "ALL" ||
        (activeTab === "UNREAD" && !notification.isRead) ||
        (activeTab === "READ" && notification.isRead);

      const matchesCategory =
        category === "ALL" || notification.category === category;

      const searchTerm = search.trim().toLowerCase();

      const matchesSearch =
        !searchTerm ||
        notification.title.toLowerCase().includes(searchTerm) ||
        notification.message.toLowerCase().includes(searchTerm) ||
        notification.actor?.toLowerCase().includes(searchTerm);

      return matchesTab && matchesCategory && matchesSearch;
    });
  }, [notifications, activeTab, category, search]);

  // Reset all filters.
  const resetFilters = useCallback(() => {
    setActiveTab("ALL");
    setSearch("");
    setCategory("ALL");
  }, []);

  return {
    notifications,
    filteredNotifications,
    preferences,

    activeTab,
    setActiveTab,

    search,
    setSearch,

    category,
    setCategory,

    unreadCount,
    readCount,
    allCount,

    markAsRead,
    markAsUnread,
    markAllAsRead,
    deleteNotification,
    clearReadNotifications,
    addNotification,
    updatePreferences,
    resetFilters,
  };
}
