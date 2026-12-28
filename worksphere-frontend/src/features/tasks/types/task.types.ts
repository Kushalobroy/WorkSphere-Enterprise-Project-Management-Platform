
export type TaskStatus =
  | "TODO"
  | "IN_PROGRESS"
  | "IN_REVIEW"
  | "DONE";

export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  projectId: string;
  projectName: string;
  assignee: string;
  assigneeInitials: string;
  dueDate: string;
  createdAt: string;
  tags: string[];
}

export type CreateTaskInput = Omit<Task, "id" | "createdAt">;

export type UpdateTaskInput = Partial<CreateTaskInput>;
