
import type { Task } from "../types/task.types";
import { mockTasks } from "../data/mockTasks";

const STORAGE_KEY = "worksphere_tasks";

function readTasks(): Task[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      const parsed: unknown = JSON.parse(stored);

      if (Array.isArray(parsed)) {
        return parsed as Task[];
      }
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }

  return mockTasks;
}

export async function getTasks(): Promise<Task[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return readTasks();
}

export async function getTaskById(
  taskId: string
): Promise<Task | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  return readTasks().find((task) => task.id === taskId);
}