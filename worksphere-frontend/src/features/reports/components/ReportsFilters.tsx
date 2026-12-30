
import { CalendarDays, Filter } from "lucide-react";

import type {
  ReportFilters,
  ReportPeriod,
} from "../types/report.types";

interface ReportsFiltersProps {
  filters: ReportFilters;
  onChange: (filters: ReportFilters) => void;
  projects: {
    id: string;
    name: string;
  }[];
}

const periods: {
  value: ReportPeriod;
  label: string;
}[] = [
  { value: "LAST_7_DAYS", label: "Last 7 days" },
  { value: "LAST_30_DAYS", label: "Last 30 days" },
  { value: "LAST_90_DAYS", label: "Last 90 days" },
  { value: "THIS_YEAR", label: "This year" },
];

export default function ReportsFilters({
  filters,
  onChange,
  projects,
}: ReportsFiltersProps) {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Filter size={17} />
        Report Filters
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative">
          <CalendarDays
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <select
            value={filters.period}
            onChange={(event) =>
              onChange({
                ...filters,
                period: event.target.value as ReportPeriod,
              })
            }
            className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm text-slate-700 outline-none transition focus:border-blue-500 sm:w-44"
          >
            {periods.map((period) => (
              <option key={period.value} value={period.value}>
                {period.label}
              </option>
            ))}
          </select>
        </div>

        <select
          value={filters.projectId}
          onChange={(event) =>
            onChange({
              ...filters,
              projectId: event.target.value,
            })
          }
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 sm:w-56"
        >
          <option value="ALL">All Projects</option>

          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}