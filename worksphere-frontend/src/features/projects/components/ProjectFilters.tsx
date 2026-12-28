
import type { ProjectStatus } from "../types/project.types";

export type ProjectStatusFilter = "ALL" | ProjectStatus;

interface ProjectFiltersProps {
  search: string;
  status: ProjectStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: ProjectStatusFilter) => void;
}

export default function ProjectFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: ProjectFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search projects..."
        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-indigo-500 sm:flex-1"
      />

      <select
        value={status}
        onChange={(event) =>
          onStatusChange(event.target.value as ProjectStatusFilter)
        }
        className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
      >
        <option value="ALL">All statuses</option>
        <option value="PLANNING">Planning</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="COMPLETED">Completed</option>
        <option value="ON_HOLD">On Hold</option>
      </select>
    </div>
  );
}
