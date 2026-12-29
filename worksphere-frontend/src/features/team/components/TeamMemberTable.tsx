
import { Eye, Pencil } from "lucide-react";

import type { TeamMember } from "../types/team.types";

interface TeamMemberTableProps {
  members: TeamMember[];
  onView: (member: TeamMember) => void;
  onEdit: (member: TeamMember) => void;
}

export default function TeamMemberTable({
  members,
  onView,
  onEdit,
}: TeamMemberTableProps) {
  const roleStyles = {
    ADMIN: "bg-purple-50 text-purple-700",
    MANAGER: "bg-indigo-50 text-indigo-700",
    MEMBER: "bg-gray-100 text-gray-700",
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead className="bg-gray-50">
            <tr>
              {[
                "Member",
                "Department",
                "Role",
                "Status",
                "Projects",
                "Tasks",
                "Actions",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {members.map((member) => (
              <tr
                key={member.id}
                className="transition hover:bg-gray-50"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                      {member.initials}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {member.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {member.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {member.department}
                </td>

                <td className="px-5 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${roleStyles[member.role]}`}>
                    {member.role}
                  </span>
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      member.status === "ACTIVE"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {member.status}
                  </span>
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {member.projectsCount}
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {member.tasksCompleted}
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onView(member)}
                      aria-label={`View ${member.name}`}
                      className="rounded-lg p-2 text-gray-500 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      onClick={() => onEdit(member)}
                      aria-label={`Edit ${member.name}`}
                      className="rounded-lg p-2 text-gray-500 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      <Pencil size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {members.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-12 text-center text-sm text-gray-500"
                >
                  No team members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
