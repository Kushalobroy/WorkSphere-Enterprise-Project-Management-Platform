
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  CalendarDays,
  Users,
  BarChart3,
  Settings,
  Zap,
  ChevronDown,
  LogOut,
  Bell,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import useAuth from "../../features/auth/hooks/useAuth";

// Navigation configuration
const navigation = [
  { name: "Overview", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Projects", icon: FolderKanban, path: "/projects" },
  { name: "My Tasks", icon: CheckSquare, path: "/tasks" },
  { name: "Calendar", icon: CalendarDays, path: "/calendar" },
  { name: "Team", icon: Users, path: "/team" },
  { name: "Notifications", path: "/notifications", icon: Bell },
  { name: "Reports", icon: BarChart3, path: "/reports" },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-5">

      {/* Brand */}
      <div className="mb-9 flex items-center gap-3">
        <div className="rounded-xl bg-indigo-600 p-2 text-white">
          <Zap size={22} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight">
            WorkSphere
          </h1>

          <p className="text-xs text-slate-500">
            Work smarter together
          </p>
        </div>
      </div>

      {/* Workspace Selector */}
      <button
        type="button"
        className="mb-8 flex items-center justify-between rounded-xl border border-slate-200 p-3 text-left transition hover:bg-slate-50"
      >
        <div>
          <p className="text-xs text-slate-400">
            WORKSPACE
          </p>

          <p className="mt-1 text-sm font-semibold">
            Obroy Technologies
          </p>
        </div>

        <ChevronDown size={17} className="text-slate-500" />
      </button>

      {/* Navigation Heading */}
      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Workspace
      </p>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <button
        type="button"
        onClick={logout}
        className="mb-2 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
      >
        <LogOut size={19} />
        Logout
      </button>

      {/* Settings */}
      <button
        type="button"
        className="mb-5 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-600 transition hover:bg-slate-100"
      >
        <Settings size={19} />
        Settings
      </button>

      {/* Dynamic User Profile */}
      <div className="border-t border-slate-200 pt-5">
        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
            {user?.name?.charAt(0).toUpperCase() ?? "U"}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-800">
              {user?.name ?? "User"}
            </p>

            <p className="text-xs text-slate-500">
              {user?.role ?? "Member"}
            </p>
          </div>

        </div>
      </div>

    </aside>
  );
}
