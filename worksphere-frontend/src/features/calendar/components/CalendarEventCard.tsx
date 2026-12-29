
import {
  CalendarDays,
  Clock3,
  Video,
  Bell,
  UserRound,
} from "lucide-react";

import type { CalendarEvent } from "../types/calendar.types";

interface CalendarEventCardProps {
  event: CalendarEvent;
  onClick: (event: CalendarEvent) => void;
  compact?: boolean;
}

const eventStyles: Record<string, string> = {
  indigo: "border-indigo-200 bg-indigo-50 text-indigo-700",
  red: "border-red-200 bg-red-50 text-red-700",
  blue: "border-blue-200 bg-blue-50 text-blue-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  purple: "border-purple-200 bg-purple-50 text-purple-700",
  green: "border-green-200 bg-green-50 text-green-700",
};

const eventIcons = {
  MEETING: Video,
  DEADLINE: CalendarDays,
  REMINDER: Bell,
  PERSONAL: UserRound,
};

export default function CalendarEventCard({
  event,
  onClick,
  compact = false,
}: CalendarEventCardProps) {
  const Icon = eventIcons[event.type];

  const colorClass =
    eventStyles[event.color] ??
    "border-slate-200 bg-slate-50 text-slate-700";

  return (
    <button
      type="button"
      onClick={() => onClick(event)}
      title={`${event.title} - ${event.startTime}`}
      className={`w-full overflow-hidden rounded-md border text-left transition hover:shadow-sm ${colorClass} ${
        compact ? "px-1.5 py-1" : "px-2.5 py-2"
      }`}
    >
      <div className="flex items-center gap-1.5">
        {!compact && <Icon size={13} className="shrink-0" />}

        <span className="truncate text-[11px] font-semibold">
          {event.isAllDay ? "All day" : event.startTime}
        </span>
      </div>

      <p className="mt-0.5 truncate text-xs font-medium">
        {event.title}
      </p>

      {!compact && event.location && (
        <div className="mt-1 flex items-center gap-1">
          <Clock3 size={11} />
          <span className="truncate text-[10px] opacity-75">
            {event.location}
          </span>
        </div>
      )}
    </button>
  );
}
