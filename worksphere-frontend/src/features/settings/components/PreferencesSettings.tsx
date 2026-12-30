
import { useState } from "react";
import { Save } from "lucide-react";

import SettingsSection from "./SettingsSection";

import type {
  UserPreferences,
  UpdatePreferencesInput,
} from "../types/settings.types";

interface PreferencesSettingsProps {
  preferences: UserPreferences;
  onSave: (data: UpdatePreferencesInput) => void;
}

export default function PreferencesSettings({
  preferences,
  onSave,
}: PreferencesSettingsProps) {
  const [formData, setFormData] = useState<UserPreferences>(() => ({
    ...preferences,
  }));

  const updateField = <K extends keyof UserPreferences>(
    field: K,
    value: UserPreferences[K]
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = () => {
    onSave(formData);
  };

  const toggleOptions = [
    {
      label: "Compact Mode",
      description: "Use a more compact interface with reduced spacing.",
      field: "compactMode" as const,
    },
    {
      label: "Desktop Notifications",
      description: "Allow desktop notifications for important updates.",
      field: "showDesktopNotifications" as const,
    },
  ];

  return (
    <SettingsSection
      title="Preferences"
      description="Customize how WorkSphere looks and behaves."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Theme
          </label>

          <select
            value={formData.theme}
            onChange={(event) =>
              updateField(
                "theme",
                event.target.value as UserPreferences["theme"]
              )
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="LIGHT">Light</option>
            <option value="DARK">Dark</option>
            <option value="SYSTEM">System Default</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Language
          </label>

          <select
            value={formData.language}
            onChange={(event) =>
              updateField("language", event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
            <option value="Tamil">Tamil</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Timezone
          </label>

          <select
            value={formData.timezone}
            onChange={(event) =>
              updateField("timezone", event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="Asia/Kolkata">India Standard Time (IST)</option>
            <option value="UTC">UTC</option>
            <option value="America/New_York">Eastern Time</option>
            <option value="Europe/London">London Time</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Date Format
          </label>

          <select
            value={formData.dateFormat}
            onChange={(event) =>
              updateField(
                "dateFormat",
                event.target.value as UserPreferences["dateFormat"]
              )
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Default Landing Page
          </label>

          <select
            value={formData.defaultLandingPage}
            onChange={(event) =>
              updateField("defaultLandingPage", event.target.value)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="/dashboard">Dashboard</option>
            <option value="/projects">Projects</option>
            <option value="/tasks">Tasks</option>
            <option value="/calendar">Calendar</option>
          </select>
        </div>
      </div>

      <div className="divide-y divide-slate-100 border-t border-slate-100">
        {toggleOptions.map((option) => (
          <div
            key={option.field}
            className="flex items-center justify-between gap-4 py-4"
          >
            <div>
              <p className="text-sm font-semibold text-slate-800">
                {option.label}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {option.description}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-label={option.label}
              aria-checked={formData[option.field]}
              onClick={() =>
                updateField(option.field, !formData[option.field])
              }
              className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                formData[option.field]
                  ? "bg-blue-600"
                  : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                  formData[option.field] ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-end border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Save size={16} />
          Save Preferences
        </button>
      </div>
    </SettingsSection>
  );
}
