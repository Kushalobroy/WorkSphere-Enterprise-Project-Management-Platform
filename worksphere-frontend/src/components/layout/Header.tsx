
import { Bell, Search, Plus } from "lucide-react";

export default function Header() {
  return (
    <header className="flex min-h-20 flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4 lg:px-8">

      <div>
        <h2 className="text-lg font-bold text-slate-900">
          Overview
        </h2>
        <p className="text-sm text-slate-500">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
          <Search size={17} className="text-slate-400" />
          <input
            type="search"
            placeholder="Search..."
            className="w-28 text-sm outline-none sm:w-40"
          />
        </div>

        <button
          aria-label="Notifications"
          className="rounded-lg border border-slate-200 p-2 hover:bg-slate-50"
        >
          <Bell size={19} />
        </button>

        <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">
          <Plus size={17} />
          <span className="hidden sm:inline">New Project</span>
        </button>
      </div>

    </header>
  );
}
