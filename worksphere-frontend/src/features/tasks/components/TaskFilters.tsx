
import { Search, SlidersHorizontal } from "lucide-react";
import type { TaskPriority, TaskStatus } from "../types/task.types";

interface TaskFiltersProps {
  search: string;
  priority: TaskPriority | "ALL";
  status: TaskStatus | "ALL";
  onSearchChange: (value: string) => void;
  onPriorityChange: (value: TaskPriority | "ALL") => void;
  onStatusChange: (value: TaskStatus | "ALL") => void;
}

export default function TaskFilters({
  search,
  priority,
  status,
  onSearchChange,
  onPriorityChange,
  onStatusChange,
}: TaskFiltersProps) {
  const selectClass =
    "rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-indigo-500";

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search tasks, projects or assignees..."
          className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
        />
      </div>

      <div className="flex items-center gap-2">
        <SlidersHorizontal size={17} className="text-slate-400" />

        <select
          value={status}
          onChange={(event) =>
            onStatusChange(event.target.value as TaskStatus | "ALL")
          }
          className={selectClass}
          aria-label="Filter by status"
        >
          <option value="ALL">All statuses</option>
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="IN_REVIEW">In Review</option>
          <option value="DONE">Done</option>
        </select>

        <select
          value={priority}
          onChange={(event) =>
            onPriorityChange(event.target.value as TaskPriority | "ALL")
          }
          className={selectClass}
          aria-label="Filter by priority"
        >
          <option value="ALL">All priorities</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
          <option value="URGENT">Urgent</option>
        </select>
      </div>
    </div>
  );
}
