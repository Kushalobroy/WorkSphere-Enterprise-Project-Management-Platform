
import type { TaskStatus } from "../types/task.types";

interface TaskStatusBadgeProps {
  status: TaskStatus;
}

const statusConfig: Record<
  TaskStatus,
  { label: string; className: string }
> = {
  TODO: {
    label: "To Do",
    className: "bg-slate-100 text-slate-600",
  },
  IN_PROGRESS: {
    label: "In Progress",
    className: "bg-blue-50 text-blue-700",
  },
  IN_REVIEW: {
    label: "In Review",
    className: "bg-amber-50 text-amber-700",
  },
  DONE: {
    label: "Done",
    className: "bg-emerald-50 text-emerald-700",
  },
};

export default function TaskStatusBadge({
  status,
}: TaskStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${config.className}`}
    >
      {config.label}
    </span>
  );
}
