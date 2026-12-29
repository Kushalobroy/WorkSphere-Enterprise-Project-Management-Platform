
export type CalendarEventType =
  | "MEETING"
  | "DEADLINE"
  | "REMINDER"
  | "PERSONAL";

export type CalendarEventStatus =
  | "SCHEDULED"
  | "COMPLETED"
  | "CANCELLED";

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;

  type: CalendarEventType;
  status: CalendarEventStatus;

  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;

  location: string;
  organizer: string;
  attendees: string[];

  projectId?: string;
  projectName?: string;

  color: string;
  isAllDay: boolean;

  createdAt: string;
  updatedAt: string;
}

export type CreateCalendarEventInput = Omit<
  CalendarEvent,
  "id" | "createdAt" | "updatedAt"
>;

export type UpdateCalendarEventInput =
  Partial<CreateCalendarEventInput>;

export type CalendarView = "MONTH" | "WEEK";
