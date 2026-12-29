
import { Search, X } from "lucide-react";
import type { NotificationCategory } from "../types/notification.types";

interface NotificationFiltersProps {
  search: string;
  category: NotificationCategory | "ALL";
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: NotificationCategory | "ALL") => void;
}

const categories: {
  value: NotificationCategory | "ALL";
  label: string;
}[] = [
  { value: "ALL", label: "All categories" },
  { value: "TASK", label: "Tasks" },
  { value: "PROJECT", label: "Projects" },
  { value: "TEAM", label: "Team" },
  { value: "MEETING", label: "Meetings" },
  { value: "SYSTEM", label: "System" },
];

export default function NotificationFilters({
  search,
  category,
  onSearchChange,
  onCategoryChange,
}: NotificationFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search notifications..."
          className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        {search && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            title="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <select
        value={category}
        onChange={(event) =>
          onCategoryChange(
            event.target.value as NotificationCategory | "ALL"
          )
        }
        className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-48"
      >
        {categories.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}
