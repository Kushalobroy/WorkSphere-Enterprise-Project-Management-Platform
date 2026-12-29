
import { mockEvents } from "../data/mockEvents";
import type { CalendarEvent } from "../types/calendar.types";

const STORAGE_KEY = "worksphere_calendar_events";

export function getInitialEvents(): CalendarEvent[] {
  try {
    const storedEvents = localStorage.getItem(STORAGE_KEY);

    if (!storedEvents) {
      return mockEvents;
    }

    const parsedEvents: unknown = JSON.parse(storedEvents);

    if (!Array.isArray(parsedEvents)) {
      return mockEvents;
    }

    return parsedEvents as CalendarEvent[];
  } catch {
    return mockEvents;
  }
}

export function saveEvents(events: CalendarEvent[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}
