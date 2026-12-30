
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import NotificationHeader from "../components/NotificationHeader";
import NotificationTabs from "../components/NotificationTabs";
import NotificationFilters from "../components/NotificationFilters";
import NotificationList from "../components/NotificationList";
import NotificationPreferences from "../components/NotificationPreferences";

import useNotifications from "../hooks/useNotifications";

import type {
  AppNotification,
  NotificationPreferences as Preferences,
} from "../types/notification.types";

export default function Notifications() {
  const navigate = useNavigate();

  const {
    // notifications,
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
    markAllAsRead,
    deleteNotification,
    clearReadNotifications,
    updatePreferences,
  } = useNotifications();

  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  const [draftPreferences, setDraftPreferences] =
    useState<Preferences>(preferences);

  const handleOpenPreferences = () => {
    setDraftPreferences({ ...preferences });
    setIsPreferencesOpen(true);
  };

  const handleSavePreferences = () => {
    updatePreferences(draftPreferences);
    setIsPreferencesOpen(false);
  };

  const handleOpenNotification = (notification: AppNotification) => {
    if (!notification.isRead) {
      markAsRead(notification.id);
    }

    if (notification.actionUrl) {
      navigate(notification.actionUrl);
    }
  };

  const handleClearRead = () => {
    if (readCount === 0) return;

    const confirmed = window.confirm(
      `Are you sure you want to clear ${readCount} read notifications?`
    );

    if (confirmed) {
      clearReadNotifications();
    }
  };

  return (
    <div className="space-y-6">
      <NotificationHeader
        unreadCount={unreadCount}
        onMarkAllRead={markAllAsRead}
        onClearRead={handleClearRead}
        onOpenPreferences={handleOpenPreferences}
      />

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <NotificationTabs
          activeTab={activeTab}
          allCount={allCount}
          unreadCount={unreadCount}
          readCount={readCount}
          onTabChange={setActiveTab}
        />

        <div className="mt-5">
          <NotificationFilters
            search={search}
            category={category}
            onSearchChange={setSearch}
            onCategoryChange={setCategory}
          />
        </div>
      </div>

      <NotificationList
        notifications={filteredNotifications}
        onRead={markAsRead}
        onDelete={deleteNotification}
        onOpen={handleOpenNotification}
      />

      {isPreferencesOpen && (
        <NotificationPreferences
          preferences={draftPreferences}
          onChange={setDraftPreferences}
          onSave={handleSavePreferences}
          onClose={() => setIsPreferencesOpen(false)}
        />
      )}
    </div>
  );
}
