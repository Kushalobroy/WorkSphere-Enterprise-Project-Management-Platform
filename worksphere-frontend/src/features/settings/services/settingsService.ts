
import { mockSettings } from "../data/mockSettings";
import type { SettingsData } from "../types/settings.types";

const SETTINGS_STORAGE_KEY = "worksphere_settings";

function cloneSettings(settings: SettingsData): SettingsData {
  return JSON.parse(JSON.stringify(settings)) as SettingsData;
}

export const settingsService = {
  async getSettings(): Promise<SettingsData> {
    await new Promise((resolve) => setTimeout(resolve, 300));

    try {
      const storedSettings = localStorage.getItem(SETTINGS_STORAGE_KEY);

      if (!storedSettings) {
        return cloneSettings(mockSettings);
      }

      const parsedSettings: Partial<SettingsData> =
        JSON.parse(storedSettings);

      return {
        ...cloneSettings(mockSettings),
        ...parsedSettings,
        profile: {
          ...mockSettings.profile,
          ...parsedSettings.profile,
        },
        preferences: {
          ...mockSettings.preferences,
          ...parsedSettings.preferences,
        },
        security: {
          ...mockSettings.security,
          ...parsedSettings.security,
        },
        notifications: {
          ...mockSettings.notifications,
          ...parsedSettings.notifications,
        },
        workspace: {
          ...mockSettings.workspace,
          ...parsedSettings.workspace,
        },
      };
    } catch (error) {
      console.error("Failed to load settings:", error);
      return cloneSettings(mockSettings);
    }
  },

  async saveSettings(settings: SettingsData): Promise<SettingsData> {
    await new Promise((resolve) => setTimeout(resolve, 300));

    try {
      localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify(settings)
      );

      return cloneSettings(settings);
    } catch (error) {
      console.error("Failed to save settings:", error);
      throw new Error("Unable to save settings. Please try again.", {
        cause: error,
      });
    }
  },

  async resetSettings(): Promise<SettingsData> {
    await new Promise((resolve) => setTimeout(resolve, 300));

    try {
      localStorage.removeItem(SETTINGS_STORAGE_KEY);
      return cloneSettings(mockSettings);
    } catch (error) {
      console.error("Failed to reset settings:", error);
      throw new Error("Unable to reset settings. Please try again.", {
        cause: error,
      });
    }
  },
};
