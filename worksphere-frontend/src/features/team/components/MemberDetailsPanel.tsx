
import {
  X,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  CalendarDays,
  Pencil,
  Trash2,
  FolderKanban,
  CheckCircle2,
  Building2,
} from "lucide-react";

import type { TeamMember } from "../types/team.types";

interface MemberDetailsPanelProps {
  member: TeamMember;
  onClose: () => void;
  onEdit: (member: TeamMember) => void;
  onRemove: (member: TeamMember) => void;
}

export default function MemberDetailsPanel({
  member,
  onClose,
  onEdit,
  onRemove,
}: MemberDetailsPanelProps) {
  const joinedDate = new Date(`${member.joinedAt}T00:00:00`);

  return (
    <div className="fixed inset-0 z-[65] flex justify-end bg-black/40">
      <div className="h-full w-full max-w-lg overflow-y-auto bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <h2 className="text-lg font-bold text-gray-900">
            Member Profile
          </h2>

          <button
            onClick={onClose}
            aria-label="Close profile"
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-700 ring-4 ring-indigo-50">
              {member.initials}
            </div>

            <h3 className="mt-4 text-xl font-bold text-gray-900">
              {member.name}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {member.designation}
            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                {member.role}
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  member.status === "ACTIVE"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {member.status}
              </span>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-gray-50 p-4">
              <FolderKanban className="text-indigo-600" size={20} />
              <p className="mt-3 text-2xl font-bold text-gray-900">
                {member.projectsCount}
              </p>
              <p className="text-xs text-gray-500">Projects</p>
            </div>

            <div className="rounded-xl bg-gray-50 p-4">
              <CheckCircle2 className="text-emerald-600" size={20} />
              <p className="mt-3 text-2xl font-bold text-gray-900">
                {member.tasksCompleted}
              </p>
              <p className="text-xs text-gray-500">Tasks Completed</p>
            </div>
          </div>

          <div className="mt-7">
            <h4 className="mb-4 font-semibold text-gray-900">
              Contact Information
            </h4>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="text-gray-400" size={18} />
                <div>
                  <p className="text-xs text-gray-400">Email</p>
                  <p className="text-sm font-medium text-gray-700">
                    {member.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="text-gray-400" size={18} />
                <div>
                  <p className="text-xs text-gray-400">Phone</p>
                  <p className="text-sm font-medium text-gray-700">
                    {member.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="text-gray-400" size={18} />
                <div>
                  <p className="text-xs text-gray-400">Location</p>
                  <p className="text-sm font-medium text-gray-700">
                    {member.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-7 border-t border-gray-100 pt-6">
            <h4 className="mb-4 font-semibold text-gray-900">
              Employment Details
            </h4>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Building2 className="text-gray-400" size={18} />
                <div>
                  <p className="text-xs text-gray-400">Department</p>
                  <p className="text-sm font-medium text-gray-700">
                    {member.department}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Briefcase className="text-gray-400" size={18} />
                <div>
                  <p className="text-xs text-gray-400">Employment Type</p>
                  <p className="text-sm font-medium text-gray-700">
                    {member.employmentType.replace("_", " ")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <CalendarDays className="text-gray-400" size={18} />
                <div>
                  <p className="text-xs text-gray-400">Joined On</p>
                  <p className="text-sm font-medium text-gray-700">
                    {Number.isNaN(joinedDate.getTime())
                      ? member.joinedAt
                      : joinedDate.toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-7 border-t border-gray-100 pt-6">
            <h4 className="mb-3 font-semibold text-gray-900">
              Professional Bio
            </h4>

            <p className="text-sm leading-6 text-gray-600">
              {member.bio}
            </p>
          </div>

          <div className="mt-7 border-t border-gray-100 pt-6">
            <h4 className="mb-3 font-semibold text-gray-900">
              Skills & Technologies
            </h4>

            <div className="flex flex-wrap gap-2">
              {member.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700"
                >
                  {skill}
                </span>
              ))}

              {member.skills.length === 0 && (
                <p className="text-sm text-gray-400">
                  No skills added yet.
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 flex gap-3 border-t border-gray-100 pt-6">
            <button
              onClick={() => onEdit(member)}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Pencil size={16} />
              Edit Member
            </button>

            <button
              onClick={() => onRemove(member)}
              className="flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              <Trash2 size={16} />
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
