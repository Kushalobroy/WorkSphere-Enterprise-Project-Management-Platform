
import type { NotificationTab } from "../types/notification.types";

interface NotificationTabsProps {
  activeTab: NotificationTab;
  allCount: number;
  unreadCount: number;
  readCount: number;
  onTabChange: (tab: NotificationTab) => void;
}

const tabs: {
  id: NotificationTab;
  label: string;
}[] = [
  { id: "ALL", label: "All" },
  { id: "UNREAD", label: "Unread" },
  { id: "READ", label: "Read" },
];

export default function NotificationTabs({
  activeTab,
  allCount,
  unreadCount,
  readCount,
  onTabChange,
}: NotificationTabsProps) {
  const counts: Record<NotificationTab, number> = {
    ALL: allCount,
    UNREAD: unreadCount,
    READ: readCount,
  };

  return (
    <div className="flex gap-6 border-b border-slate-200">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative flex items-center gap-2 pb-3 text-sm font-medium transition ${
              isActive
                ? "text-blue-600"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {tab.label}

            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                isActive
                  ? "bg-blue-100 text-blue-700"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              {counts[tab.id]}
            </span>

            {isActive && (
              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-blue-600" />
            )}
          </button>
        );
      })}
    </div>
  );
}
