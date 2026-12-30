
import type { NotificationPreferences } from "../../notifications/types/notification.types";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  designation: string;
  department: string;
  phone: string;
  location: string;
  bio: string;
  avatar: string;
  initials: string;
}

export type ThemeMode = "LIGHT" | "DARK" | "SYSTEM";

export type DateFormat =
  | "DD/MM/YYYY"
  | "MM/DD/YYYY"
  | "YYYY-MM-DD";

export interface UserPreferences {
  theme: ThemeMode;
  language: string;
  timezone: string;
  dateFormat: DateFormat;
  compactMode: boolean;
  showDesktopNotifications: boolean;
  defaultLandingPage: string;
}

export interface SecuritySettings {
  twoFactorEnabled: boolean;
  loginAlerts: boolean;
  sessionTimeout: number;
}

export interface WorkspaceSettings {
  workspaceName: string;
  organizationName: string;
  workspaceDescription: string;
  defaultProjectVisibility: "PRIVATE" | "PUBLIC";
  allowMemberInvites: boolean;
  allowGuestAccess: boolean;
}

export interface SettingsData {
  profile: UserProfile;
  preferences: UserPreferences;
  security: SecuritySettings;
  notifications: NotificationPreferences;
  workspace: WorkspaceSettings;
}

export type UpdateProfileInput = Partial<UserProfile>;
export type UpdatePreferencesInput = Partial<UserPreferences>;
export type UpdateSecurityInput = Partial<SecuritySettings>;
export type UpdateWorkspaceInput = Partial<WorkspaceSettings>;
export type UpdateNotificationSettingsInput = Partial<NotificationPreferences>;
