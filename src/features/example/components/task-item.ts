import {
  customElement,
  FASTElement,
  html,
  observable,
  when,
} from "@microsoft/fast-element";
import type { UiBadgeVariant } from "@/components/ui";
import type {
  TaskItem,
  TaskPriority,
} from "@/features/example/types/task.types";
import { cn } from "@/utils/cn";

const PRIORITY_BADGE_MAP: Record<TaskPriority, UiBadgeVariant> = {
  low: "neutral",
  medium: "warning",
  high: "danger",
};

const template = html<ExampleTaskItem>`
  ${when(
    (x) => x.task !== null,
    html<ExampleTaskItem>`
      <li
        class=${(x) =>
          cn(
            "group flex items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors",
            x.task?.completed
              ? "border-slate-800/80 bg-slate-900/40 text-slate-400"
              : "border-slate-800 bg-slate-900/80 text-slate-100 hover:border-slate-700",
          )}
      >
        <button
          type="button"
          class="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
          aria-label=${(x) =>
            `Toggle completion for ${x.task?.title ?? "task"}`}
          @click=${(x) => x.emitToggle()}
        >
          <ui-icon
            name=${(x) => (x.task?.completed ? "check-circle" : "circle")}
            size="18"
            class=${(x) =>
              x.task?.completed
                ? "text-emerald-400"
                : "text-slate-500 transition-colors group-hover:text-sky-400"}
          ></ui-icon>
          <span
            class=${(x) =>
              cn(
                "truncate text-sm font-medium",
                x.task?.completed && "line-through opacity-75",
              )}
          >
            ${(x) => x.task?.title}
          </span>
        </button>

        <div class="flex shrink-0 items-center gap-2">
          <ui-badge variant=${(x) => x.badgeVariant}>
            ${(x) => x.task?.priority}
          </ui-badge>
          <button
            type="button"
            class="inline-flex cursor-pointer items-center justify-center rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-500/15 hover:text-rose-300"
            aria-label=${(x) => `Delete ${x.task?.title ?? "task"}`}
            @click=${(x) => x.emitDelete()}
          >
            <ui-icon name="trash" size="15"></ui-icon>
          </button>
        </div>
      </li>
    `,
  )}
`;

@customElement({
  name: "example-task-item",
  template,
  shadowOptions: null,
})
export class ExampleTaskItem extends FASTElement {
  @observable public task: TaskItem | null = null;

  public get badgeVariant(): UiBadgeVariant {
    const priority = this.task?.priority ?? "low";
    return PRIORITY_BADGE_MAP[priority];
  }

  public emitToggle(): void {
    if (!this.task) {
      return;
    }
    this.$emit("task-toggle", this.task.id);
  }

  public emitDelete(): void {
    if (!this.task) {
      return;
    }
    this.$emit("task-delete", this.task.id);
  }
}
