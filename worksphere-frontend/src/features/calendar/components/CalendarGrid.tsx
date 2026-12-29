
import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  isSameDay,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
} from "date-fns";

import type {
  CalendarEvent,
  CalendarView,
} from "../types/calendar.types";

import CalendarDayCell from "./CalendarDayCell";

interface CalendarGridProps {
  currentDate: Date;
  view: CalendarView;
  events: CalendarEvent[];
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
}

const weekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function getEventsForDate(
  events: CalendarEvent[],
  date: Date
): CalendarEvent[] {
  const dateKey = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

  return events
    .filter(
      (event) =>
        event.startDate <= dateKey && event.endDate >= dateKey
    )
    .sort((a, b) => {
      if (a.isAllDay !== b.isAllDay) {
        return a.isAllDay ? -1 : 1;
      }

      return a.startTime.localeCompare(b.startTime);
    });
}

export default function CalendarGrid({
  currentDate,
  view,
  events,
  selectedDate,
  onDateSelect,
  onEventClick,
}: CalendarGridProps) {
  const calendarStart =
    view === "MONTH"
      ? startOfWeek(startOfMonth(currentDate), {
          weekStartsOn: 1,
        })
      : startOfWeek(currentDate, {
          weekStartsOn: 1,
        });

  const calendarEnd =
    view === "MONTH"
      ? endOfWeek(endOfMonth(currentDate), {
          weekStartsOn: 1,
        })
      : endOfWeek(currentDate, {
          weekStartsOn: 1,
        });

  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
        {weekDays.map((day) => (
          <div
            key={day}
            className="px-1 py-3 text-center text-xs font-semibold text-slate-500 sm:text-sm"
          >
            <span className="hidden sm:inline">{day}</span>
            <span className="sm:hidden">{day.slice(0, 3)}</span>
          </div>
        ))}
      </div>

      {/* Calendar dates */}
      <div className="grid grid-cols-7">
        {calendarDays.map((date) => (
          <CalendarDayCell
            key={date.toISOString()}
            date={date}
            events={getEventsForDate(events, date)}
            isCurrentMonth={isSameMonth(date, currentDate)}
            isToday={isToday(date)}
            isSelected={
              selectedDate
                ? isSameDay(date, selectedDate)
                : false
            }
            onSelectDate={onDateSelect}
            onEventClick={onEventClick}
          />
        ))}
      </div>
    </div>
  );
}
