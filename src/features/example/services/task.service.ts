import type {
  CreateTaskInput,
  TaskFilter,
  TaskItem,
  TaskStats,
} from "@/features/example/types/task.types";

const STORAGE_KEY = "fast_template.example_tasks.v1";

export function loadStoredTasks(): TaskItem[] | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TaskItem[]) : null;
  } catch {
    return null;
  }
}

export function saveStoredTasks(tasks: readonly TaskItem[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private-mode failures.
  }
}

export function createTaskRecord(input: CreateTaskInput): TaskItem {
  const id =
    typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `task-${Date.now()}`;

  return {
    id,
    title: input.title,
    priority: input.priority,
    completed: false,
    createdAt: new Date().toISOString(),
  };
}

export function filterTasks(
  tasks: readonly TaskItem[],
  filter: TaskFilter,
): TaskItem[] {
  if (filter === "active") {
    return tasks.filter((task) => !task.completed);
  }
  if (filter === "completed") {
    return tasks.filter((task) => task.completed);
  }
  return [...tasks];
}

export function computeTaskStats(tasks: readonly TaskItem[]): TaskStats {
  const completed = tasks.filter((task) => task.completed).length;
  return {
    total: tasks.length,
    completed,
    active: tasks.length - completed,
  };
}
