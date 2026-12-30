
import { useState } from "react";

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
  ChevronLeft,
  ChevronRight,
  Bell,
} from "lucide-react";

import { NavLink } from "react-router-dom";


const navigation = [
  { name: "Overview", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Projects", icon: FolderKanban, path: "/projects" },
  { name: "My Tasks", icon: CheckSquare, path: "/tasks" },
  { name: "Calendar", icon: CalendarDays, path: "/calendar" },
  { name: "Team", icon: Users, path: "/team" },
  { name: "Notifications", icon: Bell, path: "/notifications" },
  { name: "Reports", icon: BarChart3, path: "/reports" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  

  // Sidebar is open by default
  const [isOpen, setIsOpen] = useState(true);

  return (
    <aside
      className={`relative flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white p-4 transition-all duration-300 ease-in-out ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      {/* Sidebar Toggle */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        title={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        className="absolute -right-3 top-9 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-indigo-50 hover:text-indigo-600"
      >
        {isOpen ? (
          <ChevronLeft size={16} />
        ) : (
          <ChevronRight size={16} />
        )}
      </button>

      {/* Brand */}
      <div className={`mb-9 flex items-center ${isOpen ? "gap-3" : "justify-center"}`}>
        <div className="shrink-0 rounded-xl bg-indigo-600 p-2 text-white">
          <Zap size={22} />
        </div>

        {isOpen && (
          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight">
              WorkSphere
            </h1>
            <p className="text-xs text-slate-500 whitespace-nowrap">
              Work smarter together
            </p>
          </div>
        )}
      </div>

      {/* Workspace Selector */}
      <button
        type="button"
        title={!isOpen ? "Obroy Technologies" : undefined}
        className={`mb-8 flex items-center rounded-xl border border-slate-200 p-3 transition hover:bg-slate-50 ${
          isOpen ? "justify-between" : "justify-center"
        }`}
      >
        {isOpen && (
          <div className="min-w-0 text-left">
            <p className="text-xs text-slate-400">WORKSPACE</p>
            <p className="mt-1 truncate text-sm font-semibold">
              Obroy Technologies
            </p>
          </div>
        )}

        {!isOpen && (
          <span className="text-sm font-bold text-indigo-600">OT</span>
        )}

        {isOpen && (
          <ChevronDown size={17} className="shrink-0 text-slate-500" />
        )}
      </button>

      {/* Navigation Heading */}
      {isOpen && (
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>
      )}

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              title={!isOpen ? item.name : undefined}
              className={({ isActive }) =>
                `flex items-center rounded-lg py-3 text-sm font-medium transition ${
                  isOpen ? "gap-3 px-3" : "justify-center px-2"
                } ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100"
                }`
              }
            >
              <Icon size={19} className="shrink-0" />

              {isOpen && (
                <span className="whitespace-nowrap">
                  {item.name}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      
    </aside>
  );
}
