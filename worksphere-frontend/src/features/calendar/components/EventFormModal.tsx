
import { useEffect } from "react";
import { X, CalendarPlus } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import type {
  CalendarEvent,
  CalendarEventType,
  CreateCalendarEventInput,
} from "../types/calendar.types";

interface EventFormModalProps {
  isOpen: boolean;
  event?: CalendarEvent | null;
  initialDate?: string;
  onClose: () => void;
  onSubmit: (data: CreateCalendarEventInput) => void;
}

const eventSchema = z
  .object({
    title: z.string().trim().min(3, "Title must contain at least 3 characters"),
    description: z.string().trim().min(5, "Please provide a description"),
    type: z.enum(["MEETING", "DEADLINE", "REMINDER", "PERSONAL"]),
    status: z.enum(["SCHEDULED", "COMPLETED", "CANCELLED"]),
    startDate: z.string().min(1, "Start date is required"),
    endDate: z.string().min(1, "End date is required"),
    startTime: z.string(),
    endTime: z.string(),
    location: z.string(),
    organizer: z.string().trim().min(2, "Organizer is required"),
    attendees: z.string(),
    projectId: z.string(),
    projectName: z.string(),
    color: z.string(),
    isAllDay: z.boolean(),
  })
  .refine(
    (data) => data.endDate >= data.startDate,
    {
      message: "End date cannot be before start date",
      path: ["endDate"],
    }
  )
  .refine(
    (data) => {
      if (
        data.startDate === data.endDate &&
        !data.isAllDay &&
        data.startTime &&
        data.endTime
      ) {
        return data.endTime > data.startTime;
      }

      return true;
    },
    {
      message: "End time must be after start time",
      path: ["endTime"],
    }
  );

type EventFormValues = z.infer<typeof eventSchema>;

const defaultValues: EventFormValues = {
  title: "",
  description: "",
  type: "MEETING",
  status: "SCHEDULED",
  startDate: "",
  endDate: "",
  startTime: "09:00",
  endTime: "10:00",
  location: "",
  organizer: "Kushal",
  attendees: "",
  projectId: "",
  projectName: "",
  color: "indigo",
  isAllDay: false,
};

const projects = [
  { id: "PRJ-001", name: "E-Commerce Platform" },
  { id: "PRJ-002", name: "Customer Management System" },
  { id: "PRJ-003", name: "Mobile Banking Application" },
  { id: "PRJ-004", name: "Employee Portal" },
  { id: "PRJ-005", name: "Analytics Dashboard" },
];

const colorOptions = [
  { value: "indigo", label: "Indigo" },
  { value: "blue", label: "Blue" },
  { value: "green", label: "Green" },
  { value: "red", label: "Red" },
  { value: "amber", label: "Amber" },
  { value: "purple", label: "Purple" },
];

const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

const labelClass = "text-xs font-semibold text-slate-600";

export default function EventFormModal({
  isOpen,
  event,
  initialDate,
  onClose,
  onSubmit,
}: EventFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues,
  });

  const isAllDay = watch("isAllDay");
  const selectedProjectId = watch("projectId");

  useEffect(() => {
    if (!isOpen) return;

    if (event) {
      reset({
        title: event.title,
        description: event.description,
        type: event.type,
        status: event.status,
        startDate: event.startDate,
        endDate: event.endDate,
        startTime: event.startTime,
        endTime: event.endTime,
        location: event.location,
        organizer: event.organizer,
        attendees: event.attendees.join(", "),
        projectId: event.projectId ?? "",
        projectName: event.projectName ?? "",
        color: event.color,
        isAllDay: event.isAllDay,
      });
    } else {
      reset({
        ...defaultValues,
        startDate: initialDate ?? "",
        endDate: initialDate ?? "",
      });
    }
  }, [isOpen, event, initialDate, reset]);

  function handleFormSubmit(values: EventFormValues) {
    const selectedProject = projects.find(
      (project) => project.id === values.projectId
    );

    const eventTypeColors: Record<CalendarEventType, string> = {
      MEETING: "indigo",
      DEADLINE: "red",
      REMINDER: "amber",
      PERSONAL: "green",
    };

    const data: CreateCalendarEventInput = {
      title: values.title.trim(),
      description: values.description.trim(),
      type: values.type,
      status: values.status,
      startDate: values.startDate,
      endDate: values.endDate,
      startTime: values.isAllDay ? "" : values.startTime,
      endTime: values.isAllDay ? "" : values.endTime,
      location: values.location.trim(),
      organizer: values.organizer.trim(),
      attendees: values.attendees
        .split(",")
        .map((name) => name.trim())
        .filter(Boolean),
      projectId: selectedProject?.id || undefined,
      projectName: selectedProject?.name || undefined,
      color: values.color || eventTypeColors[values.type],
      isAllDay: values.isAllDay,
    };

    onSubmit(data);
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-3 sm:p-5">
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
              <CalendarPlus size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {event ? "Edit Event" : "Create Event"}
              </h2>
              <p className="text-xs text-slate-400">
                Enter the event information below.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close event form"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
            {/* Title */}
            <div>
              <label className={labelClass}>Event Title *</label>
              <input
                {...register("title")}
                placeholder="e.g. Sprint Planning Meeting"
                className={inputClass}
              />
              {errors.title && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className={labelClass}>Description *</label>
              <textarea
                {...register("description")}
                rows={3}
                placeholder="Describe the event..."
                className={inputClass}
              />
              {errors.description && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Category and status */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Category *</label>
                <select {...register("type")} className={inputClass}>
                  <option value="MEETING">Meeting</option>
                  <option value="DEADLINE">Deadline</option>
                  <option value="REMINDER">Reminder</option>
                  <option value="PERSONAL">Personal</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Status</label>
                <select {...register("status")} className={inputClass}>
                  <option value="SCHEDULED">Scheduled</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
            </div>

            {/* All day */}
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                {...register("isAllDay")}
                className="size-4 accent-indigo-600"
              />
              <span className="text-sm font-medium text-slate-600">
                This is an all-day event
              </span>
            </label>

            {/* Dates */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Start Date *</label>
                <input
                  type="date"
                  {...register("startDate")}
                  className={inputClass}
                />
                {errors.startDate && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.startDate.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>End Date *</label>
                <input
                  type="date"
                  {...register("endDate")}
                  className={inputClass}
                />
                {errors.endDate && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.endDate.message}
                  </p>
                )}
              </div>
            </div>

            {/* Time */}
            {!isAllDay && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Start Time</label>
                  <input
                    type="time"
                    {...register("startTime")}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>End Time</label>
                  <input
                    type="time"
                    {...register("endTime")}
                    className={inputClass}
                  />
                  {errors.endTime && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.endTime.message}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Location and organizer */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Location</label>
                <input
                  {...register("location")}
                  placeholder="Office / Online / Home"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Organizer *</label>
                <input
                  {...register("organizer")}
                  placeholder="Organizer name"
                  className={inputClass}
                />
                {errors.organizer && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.organizer.message}
                  </p>
                )}
              </div>
            </div>

            {/* Attendees */}
            <div>
              <label className={labelClass}>Attendees</label>
              <input
                {...register("attendees")}
                placeholder="Kushal, Rahul, Priya"
                className={inputClass}
              />
              <p className="mt-1 text-[11px] text-slate-400">
                Separate attendee names with commas.
              </p>
            </div>

            {/* Project */}
            <div>
              <label className={labelClass}>Associated Project</label>
              <select
                {...register("projectId", {
                  onChange: (e) => {
                    const selected = projects.find(
                      (project) => project.id === e.target.value
                    );

                    setValue("projectName", selected?.name ?? "");
                  },
                })}
                className={inputClass}
              >
                <option value="">No project association</option>

                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>

              {selectedProjectId && (
                <p className="mt-1 text-[11px] text-indigo-600">
                  Project association enabled.
                </p>
              )}
            </div>

            {/* Color */}
            <div>
              <label className={labelClass}>Event Color</label>
              <select {...register("color")} className={inputClass}>
                {colorOptions.map((color) => (
                  <option key={color.value} value={color.value}>
                    {color.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {event ? "Save Changes" : "Create Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
