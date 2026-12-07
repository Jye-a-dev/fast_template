export type TaskPriority = "low" | "medium" | "high";

export type TaskFilter = "all" | "active" | "completed";

export interface TaskItem {
  id: string;
  title: string;
  priority: TaskPriority;
  completed: boolean;
  createdAt: string;
}

export interface CreateTaskInput {
  title: string;
  priority: TaskPriority;
}

export interface TaskStats {
  total: number;
  active: number;
  completed: number;
}
