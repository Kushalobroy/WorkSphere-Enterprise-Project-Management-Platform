
import { Plus } from "lucide-react";

import type { CalendarEvent } from "../types/calendar.types";
import CalendarEventCard from "./CalendarEventCard";

interface CalendarDayCellProps {
  date: Date;
  events: CalendarEvent[];
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
  onSelectDate: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
}

export default function CalendarDayCell({
  date,
  events,
  isCurrentMonth,
  isToday,
  isSelected,
  onSelectDate,
  onEventClick,
}: CalendarDayCellProps) {
  const visibleEvents = events.slice(0, 3);
  const remainingEvents = events.length - visibleEvents.length;

  return (
    <div
      className={`group relative flex min-h-32 flex-col border-b border-r border-slate-200 p-2 transition ${
        isCurrentMonth ? "bg-white" : "bg-slate-50/70"
      } ${isSelected ? "bg-indigo-50/40" : ""}`}
    >
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onSelectDate(date)}
          aria-label={`Select ${date.toDateString()}`}
          className={`flex size-8 items-center justify-center rounded-full text-xs font-semibold transition ${
            isToday
              ? "bg-indigo-600 text-white shadow-sm"
              : isSelected
                ? "bg-indigo-100 text-indigo-700"
                : isCurrentMonth
                  ? "text-slate-700 hover:bg-slate-100"
                  : "text-slate-400 hover:bg-slate-200"
          }`}
        >
          {date.getDate()}
        </button>

        <button
          type="button"
          onClick={() => onSelectDate(date)}
          title="Select date to add an event"
          className="rounded-md p-1 text-slate-300 opacity-0 transition hover:bg-indigo-50 hover:text-indigo-600 group-hover:opacity-100 focus:opacity-100"
        >
          <Plus size={15} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1.5">
        {visibleEvents.map((event) => (
          <CalendarEventCard
            key={event.id}
            event={event}
            compact
            onClick={onEventClick}
          />
        ))}

        {remainingEvents > 0 && (
          <button
            type="button"
            onClick={() => onSelectDate(date)}
            className="px-1 text-left text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
          >
            +{remainingEvents} more
          </button>
        )}
      </div>
    </div>
  );
}
