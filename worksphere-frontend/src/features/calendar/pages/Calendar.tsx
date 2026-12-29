
import { useMemo, useState } from "react";
import {
  CalendarDays,
  CalendarCheck,
  Clock3,
  CalendarClock,
  Plus,
} from "lucide-react";
import { format } from "date-fns";

import CalendarHeader from "../components/CalendarHeader";
import CalendarToolbar from "../components/CalendarToolbar";
import CalendarFilters from "../components/CalendarFilters";
import CalendarGrid from "../components/CalendarGrid";
import EventFormModal from "../components/EventFormModal";
import EventDetailsPanel from "../components/EventDetailsPanel";

import useCalendar from "../hooks/useCalendar";

import type {
  CalendarEvent,
  CalendarEventStatus,
  CalendarEventType,
  CalendarView,
  CreateCalendarEventInput,
} from "../types/calendar.types";

export default function Calendar() {
  const {
    events,
    createEvent,
    updateEvent,
    deleteEvent,
  } = useCalendar();

  const [currentDate, setCurrentDate] = useState(new Date());

  const [view, setView] = useState<CalendarView>("MONTH");

  const [selectedDate, setSelectedDate] = useState<Date | null>(
    new Date()
  );

  const [search, setSearch] = useState("");

  const [type, setType] = useState<CalendarEventType | "ALL">(
    "ALL"
  );

  const [status, setStatus] = useState<
    CalendarEventStatus | "ALL"
  >("ALL");

  const [isFormOpen, setIsFormOpen] = useState(false);

  const [selectedEvent, setSelectedEvent] =
    useState<CalendarEvent | null>(null);

  // Filter events.
  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return events.filter((event) => {
      const matchesSearch =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query) ||
        event.organizer.toLowerCase().includes(query) ||
        (event.projectName ?? "").toLowerCase().includes(query);

      const matchesType = type === "ALL" || event.type === type;

      const matchesStatus =
        status === "ALL" || event.status === status;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [events, search, type, status]);

  // Event statistics.
  const totalEvents = events.length;

  const scheduledEvents = events.filter(
    (event) => event.status === "SCHEDULED"
  ).length;

  const completedEvents = events.filter(
    (event) => event.status === "COMPLETED"
  ).length;

  const upcomingEvents = events.filter(
    (event) =>
      event.status === "SCHEDULED" &&
      event.endDate >= format(new Date(), "yyyy-MM-dd")
  ).length;

  // Create event.
  function handleCreateEvent() {
    setSelectedEvent(null);
    setIsFormOpen(true);
  }

  // Select event to view details.
  function handleEventClick(event: CalendarEvent) {
    setSelectedEvent(event);
    setIsFormOpen(false);
  }

  // Open edit form.
  function handleEditEvent(event: CalendarEvent) {
    setSelectedEvent(event);
    setIsFormOpen(true);
  }

  // Close form.
  function handleCloseForm() {
    setIsFormOpen(false);
    setSelectedEvent(null);
  }

  // Create or update event.
  function handleFormSubmit(data: CreateCalendarEventInput) {
    if (selectedEvent) {
      updateEvent(selectedEvent.id, data);
    } else {
      createEvent(data);
    }

    handleCloseForm();
  }

  // Delete event.
  function handleDeleteEvent(event: CalendarEvent) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${event.title}"?`
    );

    if (!confirmed) return;

    deleteEvent(event.id);
    setSelectedEvent(null);
    setIsFormOpen(false);
  }

  // Select date.
  function handleDateSelect(date: Date) {
    setSelectedDate(date);

    if (view === "MONTH") {
      setCurrentDate(date);
    }
  }

  const statCards = [
    {
      title: "Total Events",
      value: totalEvents,
      icon: CalendarDays,
      iconClass: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Scheduled",
      value: scheduledEvents,
      icon: CalendarClock,
      iconClass: "bg-blue-50 text-blue-600",
    },
    {
      title: "Completed",
      value: completedEvents,
      icon: CalendarCheck,
      iconClass: "bg-green-50 text-green-600",
    },
    {
      title: "Upcoming",
      value: upcomingEvents,
      icon: Clock3,
      iconClass: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Page Header */}
      <CalendarHeader onCreateEvent={handleCreateEvent} />

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-500">
                  {stat.title}
                </p>

                <div className={`rounded-lg p-2 ${stat.iconClass}`}>
                  <Icon size={18} />
                </div>
              </div>

              <p className="mt-3 text-2xl font-bold text-slate-800">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Calendar Toolbar */}
      <CalendarToolbar
        currentDate={currentDate}
        view={view}
        onDateChange={setCurrentDate}
        onViewChange={setView}
      />

      {/* Filters */}
      <CalendarFilters
        search={search}
        type={type}
        status={status}
        onSearchChange={setSearch}
        onTypeChange={setType}
        onStatusChange={setStatus}
      />

      {/* Selected Date Information */}
      {selectedDate && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 px-4 py-3">
          <div>
            <p className="text-xs font-medium text-indigo-500">
              Selected Date
            </p>

            <p className="mt-1 text-sm font-bold text-indigo-800">
              {format(selectedDate, "EEEE, dd MMMM yyyy")}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCreateEvent}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-indigo-600 shadow-sm transition hover:bg-indigo-100"
          >
            <Plus size={15} />
            Add Event
          </button>
        </div>
      )}

      {/* Calendar Grid */}
      <CalendarGrid
        currentDate={currentDate}
        view={view}
        events={filteredEvents}
        selectedDate={selectedDate}
        onDateSelect={handleDateSelect}
        onEventClick={handleEventClick}
      />

      {/* Filter empty state */}
      {filteredEvents.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center">
          <CalendarDays
            size={30}
            className="mx-auto text-slate-300"
          />

          <h3 className="mt-3 text-sm font-bold text-slate-700">
            No matching events
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            Try changing your filters or create a new event.
          </p>
        </div>
      )}

      {/* Event Form */}
      <EventFormModal
        isOpen={isFormOpen}
        event={selectedEvent}
        initialDate={
          selectedDate ? format(selectedDate, "yyyy-MM-dd") : undefined
        }
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
      />

      {/* Event Details */}
      {selectedEvent && !isFormOpen && (
        <EventDetailsPanel
          event={
            events.find((item) => item.id === selectedEvent.id) ??
            selectedEvent
          }
          onClose={() => setSelectedEvent(null)}
          onEdit={handleEditEvent}
          onDelete={handleDeleteEvent}
        />
      )}
    </div>
  );
}
