
import { useState } from "react";
import {
  RotateCcw,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import SettingsHeader from "../components/SettingsHeader";
import SettingsSidebar, {
  type SettingsTab,
} from "../components/SettingsSidebar";

import ProfileSettings from "../components/ProfileSettings";
import PreferencesSettings from "../components/PreferencesSettings";
import SecuritySettings from "../components/SecuritySettings";
import NotificationSettings from "../components/NotificationSettings";
import WorkspaceSettings from "../components/WorkspaceSettings";

import { useSettings } from "../hooks/useSettings";

export default function Settings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("PROFILE");
  const [showResetConfirmation, setShowResetConfirmation] =
    useState(false);

  const {
    settings,
    isLoading,
    isSaving,
    error,
    successMessage,
    updateProfile,
    updatePreferences,
    updateSecurity,
    updateNotifications,
    updateWorkspace,
    resetSettings,
    clearMessages,
  } = useSettings();

  const handleTabChange = (tab: SettingsTab) => {
    clearMessages();
    setActiveTab(tab);
  };

  const handleReset = async () => {
    try {
      await resetSettings();
      setShowResetConfirmation(false);
    } catch {
      setShowResetConfirmation(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <LoaderCircle
            size={32}
            className="animate-spin text-blue-600"
          />
          <p className="text-sm text-slate-500">
            Loading settings...
          </p>
        </div>
      </div>
    );
  }

  if (!settings) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <div className="flex items-center gap-2 text-red-700">
          <AlertCircle size={20} />
          <h2 className="font-semibold">Unable to load settings</h2>
        </div>
        <p className="mt-2 text-sm text-red-600">
          {error || "Something went wrong while loading your settings."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SettingsHeader />

        <button
          type="button"
          onClick={() => {
            clearMessages();
            setShowResetConfirmation(true);
          }}
          disabled={isSaving}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RotateCcw size={16} />
          Reset Settings
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
        >
          <AlertCircle
            size={19}
            className="mt-0.5 shrink-0 text-red-600"
          />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4"
        >
          <CheckCircle2
            size={19}
            className="shrink-0 text-emerald-600"
          />
          <p className="text-sm text-emerald-700">
            {successMessage}
          </p>
        </div>
      )}

      {isSaving && (
        <div className="flex items-center gap-2 text-sm text-blue-600">
          <LoaderCircle size={16} className="animate-spin" />
          Saving your settings...
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
        <SettingsSidebar
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />

        <div className="min-w-0">
          {activeTab === "PROFILE" && (
            <ProfileSettings
              key={JSON.stringify(settings.profile)}
              profile={settings.profile}
              onSave={updateProfile}
            />
          )}

          {activeTab === "PREFERENCES" && (
            <PreferencesSettings
              key={JSON.stringify(settings.preferences)}
              preferences={settings.preferences}
              onSave={updatePreferences}
            />
          )}

          {activeTab === "SECURITY" && (
            <SecuritySettings
              key={JSON.stringify(settings.security)}
              settings={settings.security}
              onSave={updateSecurity}
            />
          )}

          {activeTab === "NOTIFICATIONS" && (
            <NotificationSettings
              key={JSON.stringify(settings.notifications)}
              preferences={settings.notifications}
              onSave={updateNotifications}
            />
          )}

          {activeTab === "WORKSPACE" && (
            <WorkspaceSettings
              key={JSON.stringify(settings.workspace)}
              settings={settings.workspace}
              onSave={updateWorkspace}
            />
          )}
        </div>
      </div>

      {showResetConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-settings-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <RotateCcw size={23} />
            </div>

            <h2
              id="reset-settings-title"
              className="text-lg font-bold text-slate-900"
            >
              Reset all settings?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              This will restore your profile, preferences, security,
              notifications and workspace settings to their default
              demo values. This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowResetConfirmation(false)}
                disabled={isSaving}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => void handleReset()}
                disabled={isSaving}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {isSaving ? "Resetting..." : "Yes, Reset"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
