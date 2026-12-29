
import {
  Bell,
  CalendarDays,
  CheckSquare,
  FolderKanban,
  Mail,
  Monitor,
  Settings,
  Users,
  X,
} from "lucide-react";
import type { ElementType } from "react";

import type { NotificationPreferences as Preferences } from "../types/notification.types";

interface NotificationPreferencesProps {
  preferences: Preferences;
  onChange: (preferences: Preferences) => void;
  onSave: () => void;
  onClose: () => void;
}

interface PreferenceItemProps {
  icon: React.ElementType;
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function PreferenceItem({
  icon: Icon,
  title,
  description,
  checked,
  onChange,
}: PreferenceItemProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
          <Icon size={18} />
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-800">
            {title}
          </p>

          <p className="mt-0.5 text-xs text-slate-500">
            {description}
          </p>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-blue-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

export default function NotificationPreferences({
  preferences,
  onChange,
  onSave,
  onClose,
}: NotificationPreferencesProps) {
  const updatePreference = (
    key: keyof Preferences,
    value: boolean
  ) => {
    onChange({
      ...preferences,
      [key]: value,
    });
  };

  const items: {
    key: keyof Preferences;
    icon: React.ElementType;
    title: string;
    description: string;
  }[] = [
    {
      key: "emailNotifications",
      icon: Mail,
      title: "Email notifications",
      description: "Receive notifications in your email inbox.",
    },
    {
      key: "pushNotifications",
      icon: Monitor,
      title: "Push notifications",
      description: "Receive browser and device notifications.",
    },
    {
      key: "taskUpdates",
      icon: CheckSquare,
      title: "Task updates",
      description: "Assignments, comments, and task status changes.",
    },
    {
      key: "projectUpdates",
      icon: FolderKanban,
      title: "Project updates",
      description: "Project progress, milestones, and changes.",
    },
    {
      key: "teamUpdates",
      icon: Users,
      title: "Team updates",
      description: "New members and team activity.",
    },
    {
      key: "meetingReminders",
      icon: CalendarDays,
      title: "Meeting reminders",
      description: "Upcoming meetings and calendar reminders.",
    },
    {
      key: "systemAlerts",
      icon: Settings,
      title: "System alerts",
      description: "Important platform updates and alerts.",
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-2.5 text-blue-600">
              <Bell size={20} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Notification preferences
              </h2>

              <p className="text-xs text-slate-500">
                Customize your notification experience.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            title="Close"
          >
            <X size={19} />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto px-5">
          <div className="divide-y divide-slate-100">
            {items.map((item) => (
              <PreferenceItem
                key={item.key}
                icon={item.icon}
                title={item.title}
                description={item.description}
                checked={preferences[item.key]}
                onChange={(value) =>
                  updatePreference(item.key, value)
                }
              />
            ))}
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 bg-slate-50 p-5">
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>

          <button
            onClick={onSave}
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Save preferences
          </button>
        </div>
      </div>
    </div>
  );
}
