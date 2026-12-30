
import type { SettingsData } from "../types/settings.types";

export const mockSettings: SettingsData = {
  profile: {
    id: "USR-001",
    name: "Kushal Obroy",
    email: "admin@worksphere.com",
    designation: "System Administrator",
    department: "Engineering",
    phone: "+91 98765 43210",
    location: "Varanasi, India",
    bio: "Passionate about building scalable software and collaborative products.",
    avatar: "",
    initials: "KO",
  },

  preferences: {
    theme: "LIGHT",
    language: "English",
    timezone: "Asia/Kolkata",
    dateFormat: "DD/MM/YYYY",
    compactMode: false,
    showDesktopNotifications: true,
    defaultLandingPage: "/dashboard",
  },

  security: {
    twoFactorEnabled: false,
    loginAlerts: true,
    sessionTimeout: 30,
  },

  notifications: {
    emailNotifications: true,
    pushNotifications: false,
    taskUpdates: true,
    projectUpdates: true,
    teamUpdates: true,
    meetingReminders: true,
    systemAlerts: true,
  },

  workspace: {
    workspaceName: "WorkSphere",
    organizationName: "WorkSphere Technologies",
    workspaceDescription:
      "A collaborative workspace for managing projects, tasks and teams.",
    defaultProjectVisibility: "PRIVATE",
    allowMemberInvites: true,
    allowGuestAccess: false,
  },
};
