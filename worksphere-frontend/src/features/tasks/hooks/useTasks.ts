
import { useCallback, useEffect, useState } from "react";
import type {
  Task,
  CreateTaskInput,
  UpdateTaskInput,
  TaskStatus,
} from "../types/task.types";
import { mockTasks } from "../data/mockTasks";

const STORAGE_KEY = "worksphere_tasks";

function getInitialTasks(): Task[] {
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

export default function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(getInitialTasks);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 300);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const createTask = useCallback((data: CreateTaskInput) => {
    const newTask: Task = {
      ...data,
      id: `TSK-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setTasks((current) => [newTask, ...current]);
    return newTask;
  }, []);

  const updateTask = useCallback(
    (taskId: string, data: UpdateTaskInput) => {
      setTasks((current) =>
        current.map((task) =>
          task.id === taskId ? { ...task, ...data } : task
        )
      );
    },
    []
  );

  const deleteTask = useCallback((taskId: string) => {
    setTasks((current) =>
      current.filter((task) => task.id !== taskId)
    );
  }, []);

  const updateTaskStatus = useCallback(
    (taskId: string, status: TaskStatus) => {
      setTasks((current) =>
        current.map((task) =>
          task.id === taskId ? { ...task, status } : task
        )
      );
    },
    []
  );

  return {
    tasks,
    isLoading,
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
  };
}
