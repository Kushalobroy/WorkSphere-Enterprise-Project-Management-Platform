
import {
  Bell,
  CalendarDays,
  Check,
  FolderKanban,
  Settings,
  Trash2,
  Users,
  CheckSquare,
} from "lucide-react";
import { formatDistanceToNow, parseISO } from "date-fns";
import type {
  AppNotification,
  NotificationCategory,
} from "../types/notification.types";

interface NotificationCardProps {
  notification: AppNotification;
  onRead: (id: string) => void;
  onDelete: (id: string) => void;
  onOpen: (notification: AppNotification) => void;
}

const categoryConfig: Record<
  NotificationCategory,
  {
    icon: typeof Bell;
    color: string;
    background: string;
  }
> = {
  TASK: {
    icon: CheckSquare,
    color: "text-blue-600",
    background: "bg-blue-100",
  },
  PROJECT: {
    icon: FolderKanban,
    color: "text-purple-600",
    background: "bg-purple-100",
  },
  TEAM: {
    icon: Users,
    color: "text-emerald-600",
    background: "bg-emerald-100",
  },
  MEETING: {
    icon: CalendarDays,
    color: "text-amber-600",
    background: "bg-amber-100",
  },
  SYSTEM: {
    icon: Settings,
    color: "text-slate-600",
    background: "bg-slate-100",
  },
};

const priorityConfig = {
  LOW: "bg-slate-100 text-slate-600",
  MEDIUM: "bg-blue-100 text-blue-700",
  HIGH: "bg-red-100 text-red-700",
};

export default function NotificationCard({
  notification,
  onRead,
  onDelete,
  onOpen,
}: NotificationCardProps) {
  const config = categoryConfig[notification.category];
  const CategoryIcon = config.icon;

  const timeAgo = (() => {
    const date = parseISO(notification.createdAt);

    return Number.isNaN(date.getTime())
      ? "Recently"
      : formatDistanceToNow(date, { addSuffix: true });
  })();

  return (
    <div
      className={`group flex gap-4 rounded-xl border p-4 transition hover:border-blue-200 hover:shadow-sm ${
        notification.isRead
          ? "border-slate-200 bg-white"
          : "border-blue-100 bg-blue-50/40"
      }`}
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${config.background}`}
      >
        <CategoryIcon size={20} className={config.color} />
      </div>

      <button
        onClick={() => onOpen(notification)}
        className="min-w-0 flex-1 text-left"
      >
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-semibold text-slate-900">
            {notification.title}
          </h3>

          {!notification.isRead && (
            <span className="h-2 w-2 rounded-full bg-blue-600" />
          )}

          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${priorityConfig[notification.priority]}`}
          >
            {notification.priority}
          </span>
        </div>

        <p className="mt-1 text-sm leading-5 text-slate-600">
          {notification.message}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
          {notification.actor && (
            <>
              <span>{notification.actor}</span>
              <span>·</span>
            </>
          )}

          <span>{timeAgo}</span>

          <span>·</span>

          <span>{notification.category}</span>
        </div>
      </button>

      <div className="flex shrink-0 items-start gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
        {!notification.isRead && (
          <button
            onClick={() => onRead(notification.id)}
            title="Mark as read"
            className="rounded-lg p-2 text-slate-400 hover:bg-blue-100 hover:text-blue-600"
          >
            <Check size={16} />
          </button>
        )}

        <button
          onClick={() => onDelete(notification.id)}
          title="Delete notification"
          className="rounded-lg p-2 text-slate-400 hover:bg-red-100 hover:text-red-600"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
