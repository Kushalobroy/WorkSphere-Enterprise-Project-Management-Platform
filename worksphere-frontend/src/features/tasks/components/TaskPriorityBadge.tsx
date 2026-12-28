
import { AlertCircle, ArrowDown, ArrowUp, Minus } from "lucide-react";
import type { TaskPriority } from "../types/task.types";

interface TaskPriorityBadgeProps {
  priority: TaskPriority;
}

const priorityConfig = {
  LOW: {
    label: "Low",
    Icon: ArrowDown,
    className: "text-slate-500",
  },
  MEDIUM: {
    label: "Medium",
    Icon: Minus,
    className: "text-blue-600",
  },
  HIGH: {
    label: "High",
    Icon: ArrowUp,
    className: "text-amber-600",
  },
  URGENT: {
    label: "Urgent",
    Icon: AlertCircle,
    className: "text-red-600",
  },
};

export default function TaskPriorityBadge({
  priority,
}: TaskPriorityBadgeProps) {
  const config = priorityConfig[priority];
  const Icon = config.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-semibold ${config.className}`}
    >
      <Icon size={14} />
      {config.label}
    </span>
  );
}
