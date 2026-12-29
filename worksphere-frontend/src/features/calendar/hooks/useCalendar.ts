
import { useCallback, useEffect, useState } from "react";

import {
  getInitialEvents,
  saveEvents,
} from "../services/calendarService";

import type {
  CalendarEvent,
  CreateCalendarEventInput,
  UpdateCalendarEventInput,
} from "../types/calendar.types";

export default function useCalendar() {
  const [events, setEvents] = useState<CalendarEvent[]>(getInitialEvents);

  // Persist whenever the events change.
  useEffect(() => {
    saveEvents(events);
  }, [events]);

  // Create event.
  const createEvent = useCallback(
    (data: CreateCalendarEventInput) => {
      const now = new Date().toISOString();

      const newEvent: CalendarEvent = {
        ...data,
        id: `EVT-${Date.now()}`,
        createdAt: now,
        updatedAt: now,
      };

      setEvents((previous) => [...previous, newEvent]);

      return newEvent;
    },
    []
  );

  // Update event.
  const updateEvent = useCallback(
    (eventId: string, data: UpdateCalendarEventInput) => {
      setEvents((previous) =>
        previous.map((event) =>
          event.id === eventId
            ? {
                ...event,
                ...data,
                updatedAt: new Date().toISOString(),
              }
            : event
        )
      );
    },
    []
  );

  // Delete event.
  const deleteEvent = useCallback((eventId: string) => {
    setEvents((previous) =>
      previous.filter((event) => event.id !== eventId)
    );
  }, []);

  // Find event.
  const getEventById = useCallback(
    (eventId: string) => {
      return events.find((event) => event.id === eventId) ?? null;
    },
    [events]
  );

  // Update event status.
  const updateEventStatus = useCallback(
    (
      eventId: string,
      status: CalendarEvent["status"]
    ) => {
      setEvents((previous) =>
        previous.map((event) =>
          event.id === eventId
            ? {
                ...event,
                status,
                updatedAt: new Date().toISOString(),
              }
            : event
        )
      );
    },
    []
  );

  return {
    events,
    createEvent,
    updateEvent,
    deleteEvent,
    getEventById,
    updateEventStatus,
  };
}
