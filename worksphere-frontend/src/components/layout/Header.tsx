
import { Search, LogOut, UserCircle, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import useAuth from "../../features/auth/hooks/useAuth";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    setIsProfileOpen(false);
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="relative z-30 flex min-h-20 flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4 lg:px-8">

      {/* Page Heading */}
      <div>
        <h2 className="text-lg font-bold text-slate-900">
          Overview
        </h2>
        <p className="text-sm text-slate-500">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 transition focus-within:border-indigo-400 focus-within:bg-white">
          <Search size={17} className="shrink-0 text-slate-400" />

          <input
            type="search"
            placeholder="Search..."
            aria-label="Search"
            className="w-28 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 sm:w-40"
          />
        </div>

        {/* User Profile */}
        <div className="relative">

          <button
            type="button"
            onClick={() => setIsProfileOpen((previous) => !previous)}
            aria-expanded={isProfileOpen}
            aria-label="Open user profile menu"
            className="flex items-center gap-3 rounded-xl border border-slate-200 px-2.5 py-2 transition hover:border-indigo-200 hover:bg-indigo-50/50"
          >
            {/* Avatar */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 ring-2 ring-white">
              {user?.name?.charAt(0).toUpperCase() ?? "U"}
            </div>

            {/* User Details */}
            <div className="hidden min-w-0 text-left sm:block">
              <p className="max-w-32 truncate text-sm font-semibold text-slate-800">
                {user?.name ?? "User"}
              </p>

              <p className="text-xs text-slate-500">
                {user?.role ?? "Member"}
              </p>
            </div>

            <ChevronDown
              size={16}
              className={`hidden text-slate-400 transition-transform sm:block ${
                isProfileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <>
              <button
                type="button"
                aria-label="Close profile menu"
                className="fixed inset-0 z-40 cursor-default"
                onClick={() => setIsProfileOpen(false)}
              />

              <div className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">

                {/* Profile Information */}
                <div className="border-b border-slate-100 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                      {user?.name?.charAt(0).toUpperCase() ?? "U"}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {user?.name ?? "User"}
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        {user?.email ?? "user@worksphere.com"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="p-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsProfileOpen(false);
                      navigate("/settings");
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    <UserCircle size={18} className="text-slate-500" />
                    My Profile
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                  >
                    <LogOut size={18} />
                    Sign Out
                  </button>
                </div>

                {/* Footer */}
                <div className="border-t border-slate-100 bg-slate-50 px-4 py-2">
                  <p className="text-xs text-slate-400">
                    WorkSphere Workspace
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
