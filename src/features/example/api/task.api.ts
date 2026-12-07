import { env } from "@/config/env";
import { taskListSchema } from "@/features/example/schemas/task.schema";
import type { TaskItem } from "@/features/example/types/task.types";

const SEED_TASKS: TaskItem[] = [
  {
    id: "task-fast-v3",
    title: "Build reactive Web Components with FAST Element v3",
    priority: "high",
    completed: true,
    createdAt: "2026-01-01T09:00:00.000Z",
  },
  {
    id: "task-zod-env",
    title: "Validate runtime config and forms with Zod v4",
    priority: "medium",
    completed: false,
    createdAt: "2026-01-01T09:15:00.000Z",
  },
  {
    id: "task-tw-v4",
    title: "Style UI primitives using Tailwind CSS v4 & Shadow DOM",
    priority: "low",
    completed: false,
    createdAt: "2026-01-01T09:30:00.000Z",
  },
];

export interface FetchTasksResult {
  tasks: TaskItem[];
  source: "api" | "fallback";
}

export async function fetchInitialTasks(
  signal?: AbortSignal,
): Promise<FetchTasksResult> {
  try {
    const response = await fetch(`${env.VITE_API_BASE_URL}/tasks`, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal,
    });

    if (!response.ok) {
      return { tasks: SEED_TASKS, source: "fallback" };
    }

    const payload: unknown = await response.json();
    const parsed = taskListSchema.safeParse(payload);

    if (!parsed.success) {
      return { tasks: SEED_TASKS, source: "fallback" };
    }

    return { tasks: parsed.data, source: "api" };
  } catch {
    return { tasks: SEED_TASKS, source: "fallback" };
  }
}
