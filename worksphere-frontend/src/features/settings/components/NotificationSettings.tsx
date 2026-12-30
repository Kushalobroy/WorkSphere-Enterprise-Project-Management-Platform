
import { useState } from "react";
import {
  Bell,
  Mail,
  Smartphone,
  CheckSquare,
  FolderKanban,
  Users,
  CalendarDays,
  ShieldAlert,
  Save,
} from "lucide-react";

import SettingsSection from "./SettingsSection";

import type { NotificationPreferences } from "../../notifications/types/notification.types";

interface NotificationSettingsProps {
  preferences: NotificationPreferences;
  onSave: (data: NotificationPreferences) => void;
}

export default function NotificationSettings({
  preferences,
  onSave,
}: NotificationSettingsProps) {
  const [formData, setFormData] =
    useState<NotificationPreferences>(() => ({
      ...preferences,
    }));

  const updateField = (
    field: keyof NotificationPreferences,
    value: boolean
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const notificationOptions = [
    {
      title: "Task Updates",
      description: "Get notified when tasks are assigned or updated.",
      field: "taskUpdates" as const,
      icon: CheckSquare,
    },
    {
      title: "Project Updates",
      description: "Receive updates about project progress and changes.",
      field: "projectUpdates" as const,
      icon: FolderKanban,
    },
    {
      title: "Team Updates",
      description: "Get notified about team member activity.",
      field: "teamUpdates" as const,
      icon: Users,
    },
    {
      title: "Meeting Reminders",
      description: "Receive reminders before scheduled meetings.",
      field: "meetingReminders" as const,
      icon: CalendarDays,
    },
    {
      title: "System Alerts",
      description: "Important security and workspace announcements.",
      field: "systemAlerts" as const,
      icon: ShieldAlert,
    },
  ];

  const handleSave = () => {
    onSave(formData);
  };

  return (
    <SettingsSection
      title="Notification Preferences"
      description="Choose which notifications you want to receive and how you receive them."
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Email Notifications
                </p>
                <p className="text-xs text-slate-500">
                  Receive updates by email.
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-label="Email Notifications"
              aria-checked={formData.emailNotifications}
              onClick={() =>
                updateField(
                  "emailNotifications",
                  !formData.emailNotifications
                )
              }
              className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                formData.emailNotifications
                  ? "bg-blue-600"
                  : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                  formData.emailNotifications ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-violet-50 p-2.5 text-violet-600">
                <Smartphone size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Push Notifications
                </p>
                <p className="text-xs text-slate-500">
                  Receive browser push notifications.
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-label="Push Notifications"
              aria-checked={formData.pushNotifications}
              onClick={() =>
                updateField(
                  "pushNotifications",
                  !formData.pushNotifications
                )
              }
              className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                formData.pushNotifications
                  ? "bg-blue-600"
                  : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                  formData.pushNotifications ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-center gap-2">
            <Bell size={18} className="text-slate-600" />
            <h3 className="text-sm font-semibold text-slate-800">
              Notification Categories
            </h3>
          </div>

          <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 px-4">
            {notificationOptions.map((option) => {
              const Icon = option.icon;
              const enabled = formData[option.field];

              return (
                <div
                  key={option.field}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                      <Icon size={18} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {option.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {option.description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-label={option.title}
                    aria-checked={enabled}
                    onClick={() =>
                      updateField(option.field, !enabled)
                    }
                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                      enabled ? "bg-blue-600" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                        enabled ? "left-6" : "left-1"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-5">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Save size={16} />
            Save Notification Settings
          </button>
        </div>
      </div>
    </SettingsSection>
  );
}
