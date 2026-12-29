
import { Search, Filter, X } from "lucide-react";

import type {
  CalendarEventStatus,
  CalendarEventType,
} from "../types/calendar.types";

interface CalendarFiltersProps {
  search: string;
  type: CalendarEventType | "ALL";
  status: CalendarEventStatus | "ALL";
  onSearchChange: (value: string) => void;
  onTypeChange: (value: CalendarEventType | "ALL") => void;
  onStatusChange: (value: CalendarEventStatus | "ALL") => void;
}

export default function CalendarFilters({
  search,
  type,
  status,
  onSearchChange,
  onTypeChange,
  onStatusChange,
}: CalendarFiltersProps) {
  const hasFilters =
    search !== "" || type !== "ALL" || status !== "ALL";

  function clearFilters() {
    onSearchChange("");
    onTypeChange("ALL");
    onStatusChange("ALL");
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center">
      <div className="relative min-w-0 flex-1">
        <Search
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search events, locations or organizers..."
          className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-9 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />

        {search && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
          >
            <X size={15} />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5 text-slate-400">
          <Filter size={16} />
          <span className="text-xs font-medium">Filters</span>
        </div>

        <select
          value={type}
          onChange={(event) =>
            onTypeChange(event.target.value as CalendarEventType | "ALL")
          }
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-600 outline-none focus:border-indigo-500"
        >
          <option value="ALL">All Categories</option>
          <option value="MEETING">Meetings</option>
          <option value="DEADLINE">Deadlines</option>
          <option value="REMINDER">Reminders</option>
          <option value="PERSONAL">Personal</option>
        </select>

        <select
          value={status}
          onChange={(event) =>
            onStatusChange(event.target.value as CalendarEventStatus | "ALL")
          }
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-600 outline-none focus:border-indigo-500"
        >
          <option value="ALL">All Status</option>
          <option value="SCHEDULED">Scheduled</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>

        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-lg px-3 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-50"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
