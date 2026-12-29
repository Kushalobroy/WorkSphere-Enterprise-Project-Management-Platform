
import {
  X,
  CalendarDays,
  Clock3,
  MapPin,
  UserRound,
  Users,
  FolderKanban,
  Pencil,
  Trash2,
  Video,
  Bell,
  BriefcaseBusiness,
} from "lucide-react";

import type { CalendarEvent } from "../types/calendar.types";

interface EventDetailsPanelProps {
  event: CalendarEvent;
  onClose: () => void;
  onEdit: (event: CalendarEvent) => void;
  onDelete: (event: CalendarEvent) => void;
}

const categoryConfig = {
  MEETING: {
    label: "Meeting",
    className: "bg-indigo-50 text-indigo-700",
    icon: Video,
  },
  DEADLINE: {
    label: "Deadline",
    className: "bg-red-50 text-red-700",
    icon: CalendarDays,
  },
  REMINDER: {
    label: "Reminder",
    className: "bg-amber-50 text-amber-700",
    icon: Bell,
  },
  PERSONAL: {
    label: "Personal",
    className: "bg-green-50 text-green-700",
    icon: BriefcaseBusiness,
  },
};

const statusConfig = {
  SCHEDULED: "bg-blue-50 text-blue-700",
  COMPLETED: "bg-green-50 text-green-700",
  CANCELLED: "bg-red-50 text-red-700",
};

function formatDate(date: string) {
  if (!date) return "Not set";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatTime(time: string) {
  if (!time) return "";

  const [hours, minutes] = time.split(":").map(Number);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return time;
  }

  const date = new Date();
  date.setHours(hours, minutes, 0, 0);

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function EventDetailsPanel({
  event,
  onClose,
  onEdit,
  onDelete,
}: EventDetailsPanelProps) {
  const category = categoryConfig[event.type];
  const CategoryIcon = category.icon;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close event details"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-details-title"
        className="relative z-10 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl"
      >
        {/* Header */}
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-7">
          <div>
            <p className="text-xs font-medium text-slate-400">
              {event.id}
            </p>

            <h2
              id="event-details-title"
              className="mt-1 text-lg font-bold text-slate-800"
            >
              Event Details
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(event)}
              title="Edit event"
              className="rounded-lg p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
            >
              <Pencil size={18} />
            </button>

            <button
              type="button"
              onClick={() => onDelete(event)}
              title="Delete event"
              className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={18} />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
            >
              <X size={20} />
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 space-y-7 overflow-y-auto p-5 sm:p-7">
          {/* Event information */}
          <section>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${category.className}`}
              >
                <CategoryIcon size={13} />
                {category.label}
              </span>

              <span
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusConfig[event.status]}`}
              >
                {event.status.replace("_", " ")}
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-bold text-slate-800">
              {event.title}
            </h1>

            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-500">
              {event.description}
            </p>
          </section>

          {/* Date and time */}
          <section className="space-y-4 rounded-xl bg-slate-50 p-4">
            <div className="flex items-start gap-3">
              <CalendarDays
                size={19}
                className="mt-0.5 shrink-0 text-indigo-600"
              />

              <div>
                <p className="text-xs text-slate-400">Date</p>

                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {formatDate(event.startDate)}
                </p>

                {event.startDate !== event.endDate && (
                  <>
                    <p className="my-1 text-xs text-slate-400">to</p>

                    <p className="text-sm font-semibold text-slate-700">
                      {formatDate(event.endDate)}
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock3
                size={19}
                className="mt-0.5 shrink-0 text-indigo-600"
              />

              <div>
                <p className="text-xs text-slate-400">Time</p>

                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {event.isAllDay
                    ? "All day"
                    : `${formatTime(event.startTime)} - ${formatTime(event.endTime)}`}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                size={19}
                className="mt-0.5 shrink-0 text-indigo-600"
              />

              <div>
                <p className="text-xs text-slate-400">Location</p>

                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {event.location || "Not specified"}
                </p>
              </div>
            </div>
          </section>

          {/* Organizer */}
          <section>
            <h3 className="mb-3 text-sm font-bold text-slate-800">
              Organizer
            </h3>

            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                {event.organizer.slice(0, 2).toUpperCase()}
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-700">
                  {event.organizer}
                </p>

                <p className="text-xs text-slate-400">
                  Event organizer
                </p>
              </div>
            </div>
          </section>

          {/* Attendees */}
          <section>
            <div className="mb-3 flex items-center gap-2">
              <Users size={18} className="text-indigo-600" />

              <h3 className="text-sm font-bold text-slate-800">
                Attendees ({event.attendees.length})
              </h3>
            </div>

            {event.attendees.length === 0 ? (
              <p className="text-sm text-slate-400">
                No attendees added.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {event.attendees.map((attendee) => (
                  <div
                    key={attendee}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2"
                  >
                    <div className="flex size-7 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-600">
                      {attendee.slice(0, 2).toUpperCase()}
                    </div>

                    <span className="text-xs font-medium text-slate-600">
                      {attendee}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Project */}
          <section>
            <div className="mb-3 flex items-center gap-2">
              <FolderKanban size={18} className="text-indigo-600" />

              <h3 className="text-sm font-bold text-slate-800">
                Associated Project
              </h3>
            </div>

            {event.projectName ? (
              <div className="rounded-lg border border-slate-200 p-3">
                <p className="text-sm font-semibold text-slate-700">
                  {event.projectName}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {event.projectId}
                </p>
              </div>
            ) : (
              <p className="text-sm text-slate-400">
                No project associated.
              </p>
            )}
          </section>
        </div>

        {/* Footer */}
        <footer className="flex justify-between border-t border-slate-200 px-5 py-4 sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => onEdit(event)}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <Pencil size={15} />
            Edit Event
          </button>
        </footer>
      </aside>
    </div>
  );
}
