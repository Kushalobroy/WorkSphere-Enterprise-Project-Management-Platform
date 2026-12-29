
import { Search, Filter, X } from "lucide-react";

import type {
  TeamRole,
  TeamMemberStatus,
} from "../types/team.types";

interface TeamFiltersProps {
  search: string;
  role: TeamRole | "ALL";
  department: string;
  status: TeamMemberStatus | "ALL";
  departments: string[];
  onSearchChange: (value: string) => void;
  onRoleChange: (value: TeamRole | "ALL") => void;
  onDepartmentChange: (value: string) => void;
  onStatusChange: (value: TeamMemberStatus | "ALL") => void;
}

export default function TeamFilters({
  search,
  role,
  department,
  status,
  departments,
  onSearchChange,
  onRoleChange,
  onDepartmentChange,
  onStatusChange,
}: TeamFiltersProps) {
  const hasFilters =
    search !== "" ||
    role !== "ALL" ||
    department !== "ALL" ||
    status !== "ALL";

  const clearFilters = () => {
    onSearchChange("");
    onRoleChange("ALL");
    onDepartmentChange("ALL");
    onStatusChange("ALL");
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, email, or department..."
            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Filter size={17} />
            Filters
          </div>

          <select
            value={role}
            onChange={(e) =>
              onRoleChange(e.target.value as TeamRole | "ALL")
            }
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-500"
          >
            <option value="ALL">All Roles</option>
            <option value="ADMIN">Admin</option>
            <option value="MANAGER">Manager</option>
            <option value="MEMBER">Member</option>
          </select>

          <select
            value={department}
            onChange={(e) => onDepartmentChange(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-500"
          >
            <option value="ALL">All Departments</option>

            {departments.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) =>
              onStatusChange(
                e.target.value as TeamMemberStatus | "ALL"
              )
            }
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-500"
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>

          {hasFilters && (
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <X size={15} />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
