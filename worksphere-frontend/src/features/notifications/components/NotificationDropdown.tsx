
import { Bell, CheckCheck, X } from "lucide-react";
import { formatDistanceToNow, parseISO } from "date-fns";
import { useNavigate } from "react-router-dom";
import type { AppNotification } from "../types/notification.types";

interface NotificationDropdownProps {
  notifications: AppNotification[];
  unreadCount: number;
  onRead: (id: string) => void;
  onMarkAllRead: () => void;
  onClose: () => void;
}

export default function NotificationDropdown({
  notifications,
  unreadCount,
  onRead,
  onMarkAllRead,
  onClose,
}: NotificationDropdownProps) {
  const navigate = useNavigate();

  const recentNotifications = notifications.slice(0, 5);

  const handleOpen = (notification: AppNotification) => {
    if (!notification.isRead) {
      onRead(notification.id);
    }

    onClose();

    navigate(notification.actionUrl || "/notifications");
  };

  const getTimeAgo = (dateString: string) => {
    const date = parseISO(dateString);

    return Number.isNaN(date.getTime())
      ? "Recently"
      : formatDistanceToNow(date, { addSuffix: true });
  };

  return (
    <div className="absolute right-0 top-14 z-50 w-[360px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-100 p-4">
        <div>
          <h3 className="font-semibold text-slate-900">
            Notifications
          </h3>

          <p className="mt-0.5 text-xs text-slate-500">
            {unreadCount} unread notifications
          </p>
        </div>

        <div className="flex items-center gap-1">
          {unreadCount > 0 && (
            <button
              onClick={onMarkAllRead}
              title="Mark all as read"
              className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
            >
              <CheckCheck size={17} />
            </button>
          )}

          <button
            onClick={onClose}
            title="Close"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
          >
            <X size={17} />
          </button>
        </div>
      </div>

      <div className="max-h-[380px] overflow-y-auto">
        {recentNotifications.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-10 text-center">
            <Bell size={28} className="text-slate-300" />

            <p className="mt-3 text-sm font-medium text-slate-700">
              No notifications yet
            </p>

            <p className="mt-1 text-xs text-slate-400">
              You're all caught up!
            </p>
          </div>
        ) : (
          recentNotifications.map((notification) => (
            <button
              key={notification.id}
              onClick={() => handleOpen(notification)}
              className={`w-full border-b border-slate-100 px-4 py-3 text-left transition hover:bg-slate-50 ${
                !notification.isRead ? "bg-blue-50/50" : ""
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                    notification.isRead
                      ? "bg-transparent"
                      : "bg-blue-600"
                  }`}
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {notification.title}
                  </p>

                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                    {notification.message}
                  </p>

                  <p className="mt-2 text-[11px] text-slate-400">
                    {getTimeAgo(notification.createdAt)}
                  </p>
                </div>
              </div>
            </button>
          ))
        )}
      </div>

      <button
        onClick={() => {
          onClose();
          navigate("/notifications");
        }}
        className="w-full bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
      >
        View all notifications
      </button>
    </div>
  );
}
