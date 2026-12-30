
import {
  UserRound,
  SlidersHorizontal,
  ShieldCheck,
  Bell,
  Building2,
} from "lucide-react";

export type SettingsTab =
  | "PROFILE"
  | "PREFERENCES"
  | "SECURITY"
  | "NOTIFICATIONS"
  | "WORKSPACE";

interface SettingsSidebarProps {
  activeTab: SettingsTab;
  onTabChange: (tab: SettingsTab) => void;
}

const settingsNavigation = [
  {
    id: "PROFILE",
    label: "Profile",
    description: "Personal information",
    icon: UserRound,
  },
  {
    id: "PREFERENCES",
    label: "Preferences",
    description: "Customize your experience",
    icon: SlidersHorizontal,
  },
  {
    id: "SECURITY",
    label: "Security",
    description: "Password and account security",
    icon: ShieldCheck,
  },
  {
    id: "NOTIFICATIONS",
    label: "Notifications",
    description: "Manage notification settings",
    icon: Bell,
  },
  {
    id: "WORKSPACE",
    label: "Workspace",
    description: "Organization configuration",
    icon: Building2,
  },
] as const;

export default function SettingsSidebar({
  activeTab,
  onTabChange,
}: SettingsSidebarProps) {
  return (
    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-3">
      <h3 className="px-3 pb-3 pt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Account Settings
      </h3>

      <nav className="space-y-1">
        {settingsNavigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Icon
                size={19}
                className={isActive ? "text-blue-600" : "text-slate-400"}
              />

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{item.label}</p>
                <p
                  className={`mt-0.5 text-xs ${
                    isActive ? "text-blue-500" : "text-slate-400"
                  }`}
                >
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
