
import { useCallback, useEffect, useState } from "react";

import { settingsService } from "../services/settingsService";

import type {
  SettingsData,
  UpdateProfileInput,
  UpdatePreferencesInput,
  UpdateSecurityInput,
  UpdateNotificationSettingsInput,
  UpdateWorkspaceInput,
} from "../types/settings.types";

export function useSettings() {
  const [settings, setSettings] = useState<SettingsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    const loadSettings = async () => {
      try {
        const response = await settingsService.getSettings();

        if (isActive) {
          setSettings(response);
          setError(null);
        }
      } catch (err) {
        if (isActive) {
          console.error("Settings loading failed:", err);
          setError("Unable to load settings.");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadSettings();

    return () => {
      isActive = false;
    };
  }, []);

  const saveUpdatedSettings = useCallback(
    async (updatedSettings: SettingsData, message: string) => {
      setIsSaving(true);
      setError(null);
      setSuccessMessage(null);

      try {
        const savedSettings =
          await settingsService.saveSettings(updatedSettings);

        setSettings(savedSettings);
        setSuccessMessage(message);

        return savedSettings;
      } catch (err) {
        console.error("Settings update failed:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Unable to save settings."
        );
        throw err;
      } finally {
        setIsSaving(false);
      }
    },
    []
  );

  const updateProfile = useCallback(
    async (data: UpdateProfileInput) => {
      if (!settings) return;

      return saveUpdatedSettings(
        {
          ...settings,
          profile: {
            ...settings.profile,
            ...data,
          },
        },
        "Profile updated successfully."
      );
    },
    [settings, saveUpdatedSettings]
  );

  const updatePreferences = useCallback(
    async (data: UpdatePreferencesInput) => {
      if (!settings) return;

      return saveUpdatedSettings(
        {
          ...settings,
          preferences: {
            ...settings.preferences,
            ...data,
          },
        },
        "Preferences updated successfully."
      );
    },
    [settings, saveUpdatedSettings]
  );

  const updateSecurity = useCallback(
    async (data: UpdateSecurityInput) => {
      if (!settings) return;

      return saveUpdatedSettings(
        {
          ...settings,
          security: {
            ...settings.security,
            ...data,
          },
        },
        "Security settings updated successfully."
      );
    },
    [settings, saveUpdatedSettings]
  );

  const updateNotifications = useCallback(
    async (data: UpdateNotificationSettingsInput) => {
      if (!settings) return;

      return saveUpdatedSettings(
        {
          ...settings,
          notifications: {
            ...settings.notifications,
            ...data,
          },
        },
        "Notification settings updated successfully."
      );
    },
    [settings, saveUpdatedSettings]
  );

  const updateWorkspace = useCallback(
    async (data: UpdateWorkspaceInput) => {
      if (!settings) return;

      return saveUpdatedSettings(
        {
          ...settings,
          workspace: {
            ...settings.workspace,
            ...data,
          },
        },
        "Workspace settings updated successfully."
      );
    },
    [settings, saveUpdatedSettings]
  );

  const resetSettings = useCallback(async () => {
    setIsSaving(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await settingsService.resetSettings();

      setSettings(response);
      setSuccessMessage("Settings restored to default values.");

      return response;
    } catch (err) {
      console.error("Settings reset failed:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to reset settings."
      );
      throw err;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const clearMessages = useCallback(() => {
    setError(null);
    setSuccessMessage(null);
  }, []);

  return {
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
  };
}
