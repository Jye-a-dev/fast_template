import { z } from "zod";

export const taskPrioritySchema = z.enum(["low", "medium", "high"]);

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Task title must be at least 3 characters.")
    .max(80, "Task title cannot exceed 80 characters."),
  priority: taskPrioritySchema,
});

export const taskItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  priority: taskPrioritySchema,
  completed: z.boolean(),
  createdAt: z.string().min(1),
});

export const taskListSchema = z.array(taskItemSchema);

export type ValidatedCreateTask = z.infer<typeof createTaskSchema>;
