
import { UserPlus, Users } from "lucide-react";

interface TeamHeaderProps {
  onInvite: () => void;
}

export default function TeamHeader({ onInvite }: TeamHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="flex items-center gap-2">
          <Users className="h-6 w-6 text-indigo-600" />
          <h1 className="text-2xl font-bold text-gray-900">
            Team Management
          </h1>
        </div>

        <p className="mt-1 text-sm text-gray-500">
          Manage your team members, roles, departments, and permissions.
        </p>
      </div>

      <button
        onClick={onInvite}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
      >
        <UserPlus size={18} />
        Add Team Member
      </button>
    </div>
  );
}
