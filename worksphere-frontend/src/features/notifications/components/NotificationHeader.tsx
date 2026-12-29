
import { Bell, CheckCheck, Settings, Trash2 } from "lucide-react";

interface NotificationHeaderProps {
  unreadCount: number;
  onMarkAllRead: () => void;
  onClearRead: () => void;
  onOpenPreferences: () => void;
}

export default function NotificationHeader({
  unreadCount,
  onMarkAllRead,
  onClearRead,
  onOpenPreferences,
}: NotificationHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-slate-900">
            Notifications
          </h1>

          {unreadCount > 0 && (
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              {unreadCount} unread
            </span>
          )}
        </div>

        <p className="mt-1 text-sm text-slate-500">
          Stay updated with your projects, tasks, and team activities.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={onMarkAllRead}
          disabled={unreadCount === 0}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <CheckCheck size={16} />
          Mark all read
        </button>

        <button
          onClick={onClearRead}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          <Trash2 size={16} />
          Clear read
        </button>

        <button
          onClick={onOpenPreferences}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          <Settings size={16} />
          Preferences
        </button>
      </div>
    </div>
  );
}
