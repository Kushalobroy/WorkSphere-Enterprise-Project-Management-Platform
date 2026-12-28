
import { useCallback, useEffect, useState } from "react";
import type {
  Project,
  CreateProjectInput,
  UpdateProjectInput,
} from "../types/project.types";
import { mockProjects } from "../data/mockProjects";

const STORAGE_KEY = "worksphere_projects";

function getInitialProjects(): Project[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      const parsed: unknown = JSON.parse(stored);

      if (Array.isArray(parsed)) {
        return parsed as Project[];
      }
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }

  return mockProjects;
}

export default function useProjects() {
  const [projects, setProjects] = useState<Project[]>(getInitialProjects);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 300);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const createProject = useCallback((data: CreateProjectInput) => {
    const newProject: Project = {
      ...data,
      id: `PRJ-${Date.now()}`,
    };

    setProjects((current) => [newProject, ...current]);
    return newProject;
  }, []);

  const updateProject = useCallback(
    (projectId: string, data: UpdateProjectInput) => {
      setProjects((current) =>
        current.map((project) =>
          project.id === projectId
            ? { ...project, ...data }
            : project
        )
      );
    },
    []
  );

  const deleteProject = useCallback((projectId: string) => {
    setProjects((current) =>
      current.filter((project) => project.id !== projectId)
    );
  }, []);

  return {
    projects,
    isLoading,
    createProject,
    updateProject,
    deleteProject,
  };
}
