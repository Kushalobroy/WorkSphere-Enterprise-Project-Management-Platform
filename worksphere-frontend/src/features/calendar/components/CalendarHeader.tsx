
import { Plus, CalendarDays } from "lucide-react";

interface CalendarHeaderProps {
  onCreateEvent: () => void;
}

export default function CalendarHeader({
  onCreateEvent,
}: CalendarHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2">
          <CalendarDays className="text-indigo-600" size={25} />

          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Calendar
          </h1>
        </div>

        <p className="mt-1 text-sm text-slate-500">
          Manage your meetings, deadlines and upcoming events.
        </p>
      </div>

      <button
        type="button"
        onClick={onCreateEvent}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        <Plus size={18} />
        Create Event
      </button>
    </div>
  );
}
