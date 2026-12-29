
import { AlertTriangle, X, Trash2 } from "lucide-react";

import type { TeamMember } from "../types/team.types";

interface RemoveMemberModalProps {
  isOpen: boolean;
  member: TeamMember | null;
  onClose: () => void;
  onConfirm: () => void;
}

export default function RemoveMemberModal({
  isOpen,
  member,
  onClose,
  onConfirm,
}: RemoveMemberModalProps) {
  if (!isOpen || !member) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <AlertTriangle size={24} />
          </div>

          <button
            onClick={onClose}
            aria-label="Close confirmation"
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
          >
            <X size={19} />
          </button>
        </div>

        <h3 className="mt-5 text-lg font-bold text-gray-900">
          Remove Team Member?
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Are you sure you want to remove{" "}
          <span className="font-semibold text-gray-900">
            {member.name}
          </span>{" "}
          from your team? This action cannot be undone.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            <Trash2 size={16} />
            Remove Member
          </button>
        </div>
      </div>
    </div>
  );
}
