
import { BellRing } from "lucide-react";
import type { AppNotification } from "../types/notification.types";
import NotificationCard from "./NotificationCard";

interface NotificationListProps {
  notifications: AppNotification[];
  onRead: (id: string) => void;
  onDelete: (id: string) => void;
  onOpen: (notification: AppNotification) => void;
}

export default function NotificationList({
  notifications,
  onRead,
  onDelete,
  onOpen,
}: NotificationListProps) {
  if (notifications.length === 0) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
          <BellRing size={25} className="text-slate-400" />
        </div>

        <h3 className="text-base font-semibold text-slate-800">
          You're all caught up!
        </h3>

        <p className="mt-2 max-w-sm text-sm text-slate-500">
          There are no notifications to display right now.
          New updates will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
          onRead={onRead}
          onDelete={onDelete}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}
