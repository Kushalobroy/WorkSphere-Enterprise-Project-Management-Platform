
import { useCallback, useEffect, useState } from "react";

import type {
  Task,
  CreateTaskInput,
  UpdateTaskInput,
  TaskStatus,
  TaskComment,
  TaskActivity,
} from "../types/task.types";

import { mockTasks } from "../data/mockTasks";

const STORAGE_KEY = "worksphere_tasks";

function getInitialTasks(): Task[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      const parsed: unknown = JSON.parse(stored);

      if (Array.isArray(parsed)) {
        return (parsed as Task[]).map((task) => ({...task, comments: Array.isArray(task.comments) ? task.comments : [],
  activities: Array.isArray(task.activities) ? task.activities : [],}));
      }
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }

  return mockTasks;
}

function createActivity(
  message: string,
  actor: string
): TaskActivity {
  return {
    id: crypto.randomUUID(),
    message,
    actor,
    createdAt: new Date().toISOString(),
  };
}

export default function useTasks(currentUser = "Kushal") {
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

  const createTask = useCallback(
    (data: CreateTaskInput) => {
      const newTask: Task = {
        ...data,
        id: `TSK-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
        comments: [],
        activities: [
          createActivity("created this task", currentUser),
        ],
      };

      setTasks((current) => [newTask, ...current]);

      return newTask;
    },
    [currentUser]
  );

  const updateTask = useCallback(
    (taskId: string, data: UpdateTaskInput) => {
      setTasks((current) =>
        current.map((task) => {
          if (task.id !== taskId) return task;

          const activities = [...task.activities];

          if (data.status && data.status !== task.status) {
            activities.push(
              createActivity(
                `changed status from ${task.status.replaceAll("_", " ")} to ${data.status.replaceAll("_", " ")}`,
                currentUser
              )
            );
          }

          if (data.assignee && data.assignee !== task.assignee) {
            activities.push(
              createActivity(
                `reassigned this task to ${data.assignee}`,
                currentUser
              )
            );
          }

          if (data.title && data.title !== task.title) {
            activities.push(
              createActivity("updated the task title", currentUser)
            );
          }

          return {
            ...task,
            ...data,
            activities,
          };
        })
      );
    },
    [currentUser]
  );

  const deleteTask = useCallback((taskId: string) => {
    setTasks((current) =>
      current.filter((task) => task.id !== taskId)
    );
  }, []);

  const updateTaskStatus = useCallback(
    (taskId: string, status: TaskStatus) => {
      setTasks((current) =>
        current.map((task) => {
          if (task.id !== taskId || task.status === status) {
            return task;
          }

          return {
            ...task,
            status,
            activities: [
              ...task.activities,
              createActivity(
                `moved this task to ${status.replaceAll("_", " ")}`,
                currentUser
              ),
            ],
          };
        })
      );
    },
    [currentUser]
  );

  const addComment = useCallback(
    (taskId: string, message: string) => {
      const newComment: TaskComment = {
        id: crypto.randomUUID(),
        author: currentUser,
        message,
        createdAt: new Date().toISOString(),
      };

      setTasks((current) =>
        current.map((task) =>
          task.id === taskId
            ? {
                ...task,
                comments: [...task.comments, newComment],
                activities: [
                  ...task.activities,
                  createActivity("added a comment", currentUser),
                ],
              }
            : task
        )
      );
    },
    [currentUser]
  );

  const getTaskById = useCallback(
    (taskId: string) => tasks.find((task) => task.id === taskId),
    [tasks]
  );

  return {
    tasks,
    isLoading,
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    addComment,
    getTaskById,
  };
}