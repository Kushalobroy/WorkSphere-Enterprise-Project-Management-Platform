
import { useEffect } from "react";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import type {
  Task,
  TaskStatus,
  CreateTaskInput,
} from "../types/task.types";


const taskSchema = z.object({
  title: z.string().min(3, "Title must contain at least 3 characters"),
  description: z.string().min(10, "Description must contain at least 10 characters"),
  status: z.enum(["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"]),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]),
  projectId: z.string().min(1, "Select a project"),
  assignee: z.string().min(1, "Select an assignee"),
  dueDate: z.string().min(1, "Due date is required"),
  tags: z.string(),
}).refine(
  (data) => data.dueDate >= new Date().toISOString().slice(0, 10),
  {
    message: "Due date cannot be in the past",
    path: ["dueDate"],
  }
);

type TaskFormData = z.infer<typeof taskSchema>;

const projects = [
  { id: "PRJ-001", name: "E-Commerce Platform" },
  { id: "PRJ-002", name: "Customer Management System" },
  { id: "PRJ-003", name: "Mobile Banking Application" },
  { id: "PRJ-004", name: "Employee Portal" },
  { id: "PRJ-005", name: "Analytics Dashboard" },
];

const members = [
  "Kushal",
  "Rahul",
  "Priya",
  "Amit",
  "Sarah",
  "Alex Morgan",
];

interface TaskFormModalProps {
  isOpen: boolean;
  task?: Task | null;
  initialStatus?: TaskStatus;
  onClose: () => void;
  onSubmit: (data: CreateTaskInput) => void;
}

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

export default function TaskFormModal({
  isOpen,
  task,
  initialStatus = "TODO",
  onClose,
  onSubmit,
}: TaskFormModalProps) {
  const isEditing = Boolean(task);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      status: initialStatus,
      priority: "MEDIUM",
      projectId: "",
      assignee: "",
      dueDate: "",
      tags: "",
    },
  });

  useEffect(() => {
    if (!isOpen) return;

    reset(
      task
        ? {
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority,
            projectId: task.projectId,
            assignee: task.assignee,
            dueDate: task.dueDate,
            tags: task.tags.join(", "),
          }
        : {
            title: "",
            description: "",
            status: initialStatus,
            priority: "MEDIUM",
            projectId: "",
            assignee: "",
            dueDate: "",
            tags: "",
          }
    );
  }, [isOpen, task, initialStatus, reset]);

  if (!isOpen) return null;

  function submitForm(data: TaskFormData) {
    const project = projects.find((item) => item.id === data.projectId);

    if (!project) return;

    const initials = data.assignee
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    onSubmit({
      title: data.title,
      description: data.description,
      status: data.status,
      priority: data.priority,
      projectId: project.id,
      projectName: project.name,
      assignee: data.assignee,
      assigneeInitials: initials,
      dueDate: data.dueDate,
      tags: data.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {isEditing ? "Edit Task" : "Create New Task"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Add task information and assign it to a team member.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(submitForm)} className="space-y-5 p-6">
          <div>
            <label className="text-sm font-medium text-slate-700">
              Task Title
            </label>
            <input
              {...register("title")}
              className={inputClass}
              placeholder="Enter task title"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-500">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              {...register("description")}
              rows={3}
              className={inputClass}
              placeholder="Describe the task..."
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700">
                Project
              </label>
              <select {...register("projectId")} className={inputClass}>
                <option value="">Select project</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
              {errors.projectId && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.projectId.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Assignee
              </label>
              <select {...register("assignee")} className={inputClass}>
                <option value="">Select member</option>
                {members.map((member) => (
                  <option key={member} value={member}>
                    {member}
                  </option>
                ))}
              </select>
              {errors.assignee && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.assignee.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Status
              </label>
              <select {...register("status")} className={inputClass}>
                <option value="TODO">To Do</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="IN_REVIEW">In Review</option>
                <option value="DONE">Done</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Priority
              </label>
              <select {...register("priority")} className={inputClass}>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Due Date
              </label>
              <input
                type="date"
                {...register("dueDate")}
                className={inputClass}
              />
              {errors.dueDate && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.dueDate.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Tags
              </label>
              <input
                {...register("tags")}
                className={inputClass}
                placeholder="Frontend, API, Testing"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              {isEditing ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}