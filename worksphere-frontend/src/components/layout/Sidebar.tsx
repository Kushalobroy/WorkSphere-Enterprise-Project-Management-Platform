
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
} from "lucide-react";

import useAuth from "../../features/auth/hooks/useAuth";
import { LogOut } from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Projects", icon: FolderKanban, path: "/projects" },
  { name: "My Tasks", icon: CheckSquare, path: "/tasks" },
  { name: "Calendar", icon: CalendarDays, path: "/calendar" },
  { name: "Team", icon: Users, path: "/team" },
  { name: "Reports", icon: BarChart3, path: "/reports" },
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-5">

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

      <button className="mb-8 flex items-center justify-between rounded-xl border border-slate-200 p-3 text-left hover:bg-slate-50">
        <div>
          <p className="text-xs text-slate-400">WORKSPACE</p>
          <p className="mt-1 text-sm font-semibold">
            Obroy Technologies
          </p>
        </div>
        <ChevronDown size={17} />
      </button>

      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Workspace
      </p>

      <nav className="flex-1 space-y-1">
        {navigation.map((item, index) => {
          const Icon = item.icon;
          const active = index === 0;

          return (
            <a
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                active
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </a>
          );
        })}
      </nav>

      <button className="mb-5 flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-600 hover:bg-slate-100">
        <Settings size={19} />
        Settings
      </button>

      <div className="border-t border-slate-200 pt-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
            K
          </div>
          <div>
            <p className="text-sm font-semibold">Kushal</p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </div>

    </aside>
  );
}
