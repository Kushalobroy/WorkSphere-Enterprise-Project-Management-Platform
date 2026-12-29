
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";

import type { CalendarView } from "../types/calendar.types";

interface CalendarToolbarProps {
  currentDate: Date;
  view: CalendarView;
  onDateChange: (date: Date) => void;
  onViewChange: (view: CalendarView) => void;
}

export default function CalendarToolbar({
  currentDate,
  view,
  onDateChange,
  onViewChange,
}: CalendarToolbarProps) {
  const formattedDate = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  function goToPrevious() {
    const date = new Date(currentDate);

    if (view === "MONTH") {
      date.setMonth(date.getMonth() - 1);
    } else {
      date.setDate(date.getDate() - 7);
    }

    onDateChange(date);
  }

  function goToNext() {
    const date = new Date(currentDate);

    if (view === "MONTH") {
      date.setMonth(date.getMonth() + 1);
    } else {
      date.setDate(date.getDate() + 7);
    }

    onDateChange(date);
  }

  function goToToday() {
    onDateChange(new Date());
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={goToPrevious}
            aria-label="Previous period"
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Next period"
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        <h2 className="min-w-36 text-lg font-bold text-slate-800">
          {formattedDate}
        </h2>

        <button
          type="button"
          onClick={goToToday}
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
        >
          Today
        </button>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <CalendarDays size={16} />
          <span>Calendar View</span>
        </div>

        <div className="flex rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => onViewChange("MONTH")}
            className={`rounded-md px-4 py-2 text-xs font-semibold transition ${
              view === "MONTH"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Month
          </button>

          <button
            type="button"
            onClick={() => onViewChange("WEEK")}
            className={`rounded-md px-4 py-2 text-xs font-semibold transition ${
              view === "WEEK"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            Week
          </button>
        </div>
      </div>
    </div>
  );
}
