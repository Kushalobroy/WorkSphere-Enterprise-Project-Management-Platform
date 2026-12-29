
export type TaskStatus =
  | "TODO"
  | "IN_PROGRESS"
  | "IN_REVIEW"
  | "DONE";

export type TaskPriority =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "URGENT";

export interface TaskComment {
  id: string;
  author: string;
  message: string;
  createdAt: string;
}

export interface TaskActivity {
  id: string;
  message: string;
  createdAt: string;
  actor: string;
}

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
  comments: TaskComment[];
  activities: TaskActivity[];
}

export type CreateTaskInput = Omit<
  Task,
  "id" | "createdAt" | "comments" | "activities"
>;

export type UpdateTaskInput = Partial<CreateTaskInput>;