
import { useMemo, useState } from "react";
import {
  FolderKanban,
  Clock3,
  CheckCircle2,
  Users,
  Plus,
} from "lucide-react";

import useProjects from "../hooks/useProjects";
import ProjectCard from "../components/ProjectCard";
import ProjectFilters, {
  type ProjectStatusFilter,
} from "../components/ProjectFilters";
import ProjectFormModal from "../components/ProjectFormModal";
import DeleteProjectModal from "../components/DeleteProjectModal";

import type { Project } from "../types/project.types";

function StatCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: number;
  icon: typeof FolderKanban;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <Icon size={20} className="text-indigo-600" />
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-800">{value}</p>
    </div>
  );
}

export default function Projects() {
  const {
    projects,
    isLoading,
    createProject,
    updateProject,
    deleteProject,
  } = useProjects();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ProjectStatusFilter>("ALL");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        project.name.toLowerCase().includes(searchText) ||
        project.id.toLowerCase().includes(searchText) ||
        project.owner.toLowerCase().includes(searchText);

      const matchesStatus =
        status === "ALL" || project.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [projects, search, status]);

  const inProgress = projects.filter(
    (project) => project.status === "IN_PROGRESS"
  ).length;

  const completed = projects.filter(
    (project) => project.status === "COMPLETED"
  ).length;

  const totalMembers = projects.reduce(
    (total, project) => total + project.teamMembers,
    0
  );

  function openCreateModal() {
    setSelectedProject(null);
    setIsFormOpen(true);
  }

  function openEditModal(project: Project) {
    setSelectedProject(project);
    setIsFormOpen(true);
  }

  function closeFormModal() {
    setIsFormOpen(false);
    setSelectedProject(null);
  }

  function handleProjectSubmit(
    data: Omit<Project, "id">
  ) {
    if (selectedProject) {
      updateProject(selectedProject.id, data);
    } else {
      createProject(data);
    }

    closeFormModal();
  }

  function handleDeleteProject() {
    if (!projectToDelete) return;

    deleteProject(projectToDelete.id);
    setProjectToDelete(null);
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Projects</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage, organize and track your projects.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          <Plus size={18} />
          Create Project
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Projects"
          value={projects.length}
          icon={FolderKanban}
        />
        <StatCard
          title="In Progress"
          value={inProgress}
          icon={Clock3}
        />
        <StatCard
          title="Completed"
          value={completed}
          icon={CheckCircle2}
        />
        <StatCard
          title="Team Members"
          value={totalMembers}
          icon={Users}
        />
      </div>

      <ProjectFilters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
      />

      {isLoading ? (
        <div className="rounded-xl bg-white p-10 text-center text-slate-500">
          Loading projects...
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <FolderKanban
            size={36}
            className="mx-auto text-slate-300"
          />
          <h3 className="mt-4 font-semibold text-slate-800">
            No projects found
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Try changing your search or create a new project.
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="mt-4 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
          >
            + Create your first project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={openEditModal}
              onDelete={setProjectToDelete}
            />
          ))}
        </div>
      )}

      <ProjectFormModal
        isOpen={isFormOpen}
        project={selectedProject}
        onClose={closeFormModal}
        onSubmit={handleProjectSubmit}
      />

      <DeleteProjectModal
        project={projectToDelete}
        onClose={() => setProjectToDelete(null)}
        onConfirm={handleDeleteProject}
      />
    </div>
  );
}
