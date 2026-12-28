
import {
  CalendarDays,
  Users,
  ArrowUpRight,
  Pencil,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../types/project.types";
import ProjectStatusBadge from "./ProjectStatusBadge";

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
}

const priorityStyles = {
  LOW: "bg-slate-100 text-slate-600",
  MEDIUM: "bg-amber-50 text-amber-700",
  HIGH: "bg-red-50 text-red-600",
};

export default function ProjectCard({
  project,
  onEdit,
  onDelete,
}: ProjectCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-400">{project.id}</p>
          <h3 className="mt-2 text-lg font-semibold text-slate-800">
            {project.name}
          </h3>
        </div>
        <ProjectStatusBadge status={project.status} />
      </div>

      <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
        {project.description}
      </p>

      <div className="mt-3">
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${priorityStyles[project.priority]}`}
        >
          {project.priority} Priority
        </span>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex justify-between text-sm">
          <span className="font-medium text-slate-600">Progress</span>
          <span className="font-semibold text-slate-800">
            {project.progress}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
        <span className="flex items-center gap-2">
          <CalendarDays size={16} />
          Due {project.dueDate}
        </span>
        <span className="flex items-center gap-2">
          <Users size={16} />
          {project.teamMembers} members
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-sm text-slate-500">
          Owner: <strong className="text-slate-700">{project.owner}</strong>
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(project)}
            title="Edit project"
            aria-label={`Edit ${project.name}`}
            className="rounded-lg p-2 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
          >
            <Pencil size={17} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(project)}
            title="Delete project"
            aria-label={`Delete ${project.name}`}
            className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={17} />
          </button>
          <Link
            to={`/projects/${project.id}`}
            title="View details"
            aria-label={`View ${project.name}`}
            className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </article>
  );
}
