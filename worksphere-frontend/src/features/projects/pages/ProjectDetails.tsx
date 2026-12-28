
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Users } from "lucide-react";
import { useEffect, useState } from "react";

import type { Project } from "../types/project.types";
import { getProjectById } from "../services/projectService";
import ProjectStatusBadge from "../components/ProjectStatusBadge";

export default function ProjectDetails() {
  const { projectId } = useParams<{ projectId: string }>();

  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadProject() {
      try {
        if (!projectId) return;

        const data = await getProjectById(projectId);

        if (active) {
          setProject(data ?? null);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadProject();

    return () => {
      active = false;
    };
  }, [projectId]);

  if (isLoading) {
    return <p className="p-8 text-slate-500">Loading project details...</p>;
  }

  if (!project) {
    return (
      <div className="rounded-xl bg-white p-8">
        <h1 className="text-xl font-bold">Project not found</h1>
        <Link to="/projects" className="mt-4 inline-block text-indigo-600">
          Back to projects
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800"
      >
        <ArrowLeft size={17} />
        Back to projects
      </Link>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          <div>
            <p className="text-sm text-slate-400">{project.id}</p>
            <h1 className="mt-2 text-2xl font-bold text-slate-800">
              {project.name}
            </h1>
            <p className="mt-3 max-w-2xl text-slate-500">
              {project.description}
            </p>
          </div>

          <ProjectStatusBadge status={project.status} />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Project Owner</p>
            <p className="mt-2 font-semibold text-slate-800">
              {project.owner}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <p className="flex items-center gap-2 text-sm text-slate-500">
              <CalendarDays size={16} /> Due Date
            </p>
            <p className="mt-2 font-semibold text-slate-800">
              {project.dueDate}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 p-4">
            <p className="flex items-center gap-2 text-sm text-slate-500">
              <Users size={16} /> Team Members
            </p>
            <p className="mt-2 font-semibold text-slate-800">
              {project.teamMembers}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex justify-between">
            <h2 className="font-semibold text-slate-800">Project Progress</h2>
            <span className="font-semibold text-indigo-600">
              {project.progress}%
            </span>
          </div>

          <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-600"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Start Date</p>
            <p className="mt-1 font-medium text-slate-800">
              {project.startDate}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Priority</p>
            <p className="mt-1 font-medium text-slate-800">
              {project.priority}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
