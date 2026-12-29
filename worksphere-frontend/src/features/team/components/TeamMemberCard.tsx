
import {
  Mail,
  MapPin,
  Briefcase,
  MoreVertical,
  Eye,
  Pencil,
} from "lucide-react";

import type { TeamMember } from "../types/team.types";

interface TeamMemberCardProps {
  member: TeamMember;
  onView: (member: TeamMember) => void;
  onEdit: (member: TeamMember) => void;
}

const roleStyles = {
  ADMIN: "bg-purple-50 text-purple-700",
  MANAGER: "bg-indigo-50 text-indigo-700",
  MEMBER: "bg-gray-100 text-gray-700",
};

export default function TeamMemberCard({
  member,
  onView,
  onEdit,
}: TeamMemberCardProps) {
  return (
    <div className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
            {member.initials}
          </div>

          <div>
            <h3 className="font-semibold text-gray-900">
              {member.name}
            </h3>

            <p className="text-xs text-gray-500">
              {member.designation}
            </p>
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label={`Actions for ${member.name}`}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            onClick={() => onView(member)}
          >
            <MoreVertical size={19} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${roleStyles[member.role]}`}>
          {member.role}
        </span>

        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
            member.status === "ACTIVE"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {member.status}
        </span>
      </div>

      <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Mail size={15} />
          <span className="truncate">{member.email}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <MapPin size={15} />
          <span>{member.location}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Briefcase size={15} />
          <span>{member.department}</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 rounded-lg bg-gray-50 p-3">
        <div>
          <p className="text-xs text-gray-500">Projects</p>
          <p className="mt-1 font-semibold text-gray-900">
            {member.projectsCount}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Tasks Completed</p>
          <p className="mt-1 font-semibold text-gray-900">
            {member.tasksCompleted}
          </p>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => onView(member)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          <Eye size={16} />
          View
        </button>

        <button
          onClick={() => onEdit(member)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100"
        >
          <Pencil size={16} />
          Edit
        </button>
      </div>
    </div>
  );
}
