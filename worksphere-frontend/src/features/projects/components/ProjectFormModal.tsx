
import { useEffect } from "react";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import type { Project } from "../types/project.types";

const projectSchema = z.object({
  name: z.string().min(3, "Project name must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  status: z.enum(["PLANNING", "IN_PROGRESS", "COMPLETED", "ON_HOLD"]),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  progress: z.coerce.number().min(0).max(100),
  startDate: z.string().min(1, "Start date is required"),
  dueDate: z.string().min(1, "Due date is required"),
  teamMembers: z.coerce.number().int().min(1, "At least one member is required"),
  owner: z.string().min(2, "Owner name is required"),
}).refine((data) => data.dueDate >= data.startDate, {
  message: "Due date cannot be before start date",
  path: ["dueDate"],
});

type ProjectFormData = z.infer<typeof projectSchema>;

interface ProjectFormModalProps {
  isOpen: boolean;
  project?: Project | null;
  onClose: () => void;
  onSubmit: (data: Omit<Project, "id">) => void;
}

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

const labelClass = "text-sm font-medium text-slate-700";

export default function ProjectFormModal({
  isOpen,
  project,
  onClose,
  onSubmit,
}: ProjectFormModalProps) {
  const isEditing = Boolean(project);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: "",
      description: "",
      status: "PLANNING",
      priority: "MEDIUM",
      progress: 0,
      startDate: "",
      dueDate: "",
      teamMembers: 1,
      owner: "",
    },
  });

  useEffect(() => {
    if (!isOpen) return;

    reset(
      project
        ? {
            name: project.name,
            description: project.description,
            status: project.status,
            priority: project.priority,
            progress: project.progress,
            startDate: project.startDate,
            dueDate: project.dueDate,
            teamMembers: project.teamMembers,
            owner: project.owner,
          }
        : {
            name: "",
            description: "",
            status: "PLANNING",
            priority: "MEDIUM",
            progress: 0,
            startDate: "",
            dueDate: "",
            teamMembers: 1,
            owner: "",
          }
    );
  }, [isOpen, project, reset]);

  if (!isOpen) return null;

  function submitForm(data: ProjectFormData) {
    const { name, description, status, priority, progress,
      startDate, dueDate, teamMembers, owner } = data;

    onSubmit({
      name,
      description,
      status,
      priority,
      progress,
      startDate,
      dueDate,
      teamMembers,
      owner,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {isEditing ? "Edit Project" : "Create New Project"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {isEditing
                ? "Update your project information."
                : "Enter the details for your new project."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(submitForm)} className="space-y-5 p-6">
          <div>
            <label className={labelClass}>Project Name</label>
            <input {...register("name")} className={inputClass} placeholder="e.g. E-Commerce Platform" />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <textarea {...register("description")} rows={3} className={inputClass} placeholder="Describe the project..." />
            {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Status</label>
              <select {...register("status")} className={inputClass}>
                <option value="PLANNING">Planning</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
                <option value="ON_HOLD">On Hold</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Priority</label>
              <select {...register("priority")} className={inputClass}>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Start Date</label>
              <input type="date" {...register("startDate")} className={inputClass} />
              {errors.startDate && <p className="mt-1 text-xs text-red-500">{errors.startDate.message}</p>}
            </div>

            <div>
              <label className={labelClass}>Due Date</label>
              <input type="date" {...register("dueDate")} className={inputClass} />
              {errors.dueDate && <p className="mt-1 text-xs text-red-500">{errors.dueDate.message}</p>}
            </div>

            <div>
              <label className={labelClass}>Progress (%)</label>
              <input type="number" min="0" max="100" {...register("progress")} className={inputClass} />
              {errors.progress && <p className="mt-1 text-xs text-red-500">{errors.progress.message}</p>}
            </div>

            <div>
              <label className={labelClass}>Team Members</label>
              <input type="number" min="1" {...register("teamMembers")} className={inputClass} />
              {errors.teamMembers && <p className="mt-1 text-xs text-red-500">{errors.teamMembers.message}</p>}
            </div>
          </div>

          <div>
            <label className={labelClass}>Project Owner</label>
            <input {...register("owner")} className={inputClass} placeholder="Enter owner name" />
            {errors.owner && <p className="mt-1 text-xs text-red-500">{errors.owner.message}</p>}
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
              {isEditing ? "Save Changes" : "Create Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
