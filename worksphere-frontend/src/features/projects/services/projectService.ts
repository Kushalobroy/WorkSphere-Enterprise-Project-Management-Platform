
import { mockProjects } from "../data/mockProjects";
import type { Project } from "../types/project.types";

const STORAGE_KEY = "worksphere_projects";

function readProjects(): Project[] {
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

export async function getProjects(): Promise<Project[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return readProjects();
}

export async function getProjectById(
  projectId: string
): Promise<Project | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  return readProjects().find((project) => project.id === projectId);
}
