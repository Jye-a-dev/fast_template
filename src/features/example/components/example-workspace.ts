import {
  attr,
  customElement,
  FASTElement,
  html,
  observable,
  ref,
  repeat,
  when,
} from "@microsoft/fast-element";
import { env } from "@/config/env";
import { fetchInitialTasks } from "@/features/example/api/task.api";
import { createTaskSchema } from "@/features/example/schemas/task.schema";
import {
  computeTaskStats,
  createTaskRecord,
  filterTasks,
  loadStoredTasks,
  saveStoredTasks,
} from "@/features/example/services/task.service";
import type {
  TaskFilter,
  TaskItem,
  TaskPriority,
  TaskStats,
} from "@/features/example/types/task.types";
import { cn } from "@/utils/cn";
import "./task-item";

const FILTERS: readonly { id: TaskFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "completed", label: "Completed" },
];

const template = html<ExampleWorkspace>`
  <section class="mx-auto w-full max-w-3xl space-y-6">
    <header
      class="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-slate-950/50 sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="space-y-1.5">
        <div class="flex items-center gap-2">
          <ui-icon name="layers" size="20" class="text-sky-400"></ui-icon>
          <h1 class="text-xl font-semibold tracking-tight text-white">
            ${(x) => x.heading}
          </h1>
          <ui-badge variant="info">FAST v3</ui-badge>
        </div>
        <p class="text-sm text-slate-400">
          Validated with Zod, styled with Tailwind CSS v4 &amp; Shadow DOM
          primitives.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <ui-badge
          variant=${(x) => (x.dataSource === "api" ? "success" : "neutral")}
        >
          <ui-icon name="shield" size="12"></ui-icon>
          ${(x) =>
            x.dataSource === "api" ? "Live API" : "Local Seed + Storage"}
        </ui-badge>
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          ?disabled=${(x) => x.isSyncing}
          @click=${(x) => void x.syncFromApi()}
        >
          <ui-icon
            name="refresh"
            size="13"
            class=${(x) => (x.isSyncing ? "animate-spin" : "")}
          ></ui-icon>
          Sync
        </button>
      </div>
    </header>

    <div
      class="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg"
    >
      <form
        class="space-y-3"
        @submit=${(x, c) => x.handleSubmit(c.event)}
        novalidate
      >
        <div class="flex flex-col gap-3 sm:flex-row">
          <input
            ${ref("titleInput")}
            type="text"
            name="title"
            placeholder="Add a task (e.g. Configure FAST Element signal bindings)..."
            class=${(x) =>
              cn(
                "flex-1 rounded-xl border bg-slate-950/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:outline-none",
                x.formError
                  ? "border-rose-500/70 focus:ring-rose-500/30"
                  : "border-slate-800 focus:border-sky-500 focus:ring-sky-500/25",
              )}
            :value=${(x) => x.draftTitle}
            @input=${(x, c) => x.handleTitleInput(c.event)}
          />

          <select
            aria-label="Priority"
            class="rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/25 focus:outline-none"
            :value=${(x) => x.draftPriority}
            @change=${(x, c) => x.handlePriorityChange(c.event)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button
            type="submit"
            class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 active:bg-sky-600"
          >
            <ui-icon name="plus" size="16"></ui-icon>
            Add Task
          </button>
        </div>

        ${when(
          (x) => Boolean(x.formError),
          html<ExampleWorkspace>`
            <p
              role="alert"
              class="flex items-center gap-1.5 text-xs font-medium text-rose-400"
            >
              <ui-icon name="alert-circle" size="14"></ui-icon>
              <span>${(x) => x.formError}</span>
            </p>
          `,
        )}
      </form>

      <div
        class="mt-6 flex flex-col gap-3 border-t border-slate-800/80 pt-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div
          class="inline-flex rounded-xl border border-slate-800 bg-slate-950/70 p-1"
        >
          ${repeat(
            () => FILTERS,
            html<(typeof FILTERS)[number], ExampleWorkspace>`
              <button
                type="button"
                class=${(item, c) =>
                  cn(
                    "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                    c.parent.activeFilter === item.id
                      ? "bg-slate-800 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200",
                  )}
                @click=${(item, c) => c.parent.setFilter(item.id)}
              >
                ${(item) => item.label}
              </button>
            `,
          )}
        </div>

        <div class="flex items-center gap-2 text-xs text-slate-400">
          <span
            >Total:
            <strong class="text-slate-200"
              >${(x) => x.stats.total}</strong
            ></span
          >
          <span>•</span>
          <span
            >Active:
            <strong class="text-sky-300">${(x) => x.stats.active}</strong></span
          >
          <span>•</span>
          <span
            >Done:
            <strong class="text-emerald-300"
              >${(x) => x.stats.completed}</strong
            ></span
          >
        </div>
      </div>

      <div class="mt-4">
        ${when(
          (x) => x.filteredTasks.length === 0,
          html<ExampleWorkspace>`
            <div
              class="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-800 py-10 text-center"
            >
              <ui-icon
                name="sparkles"
                size="22"
                class="text-slate-500"
              ></ui-icon>
              <p class="text-sm font-medium text-slate-300">
                No tasks match the current filter.
              </p>
              <button
                type="button"
                class="cursor-pointer text-xs font-medium text-sky-400 hover:text-sky-300"
                @click=${(x) => x.focusComposer()}
              >
                Focus input to create one
              </button>
            </div>
          `,
          html<ExampleWorkspace>`
            <ul class="space-y-2.5">
              ${repeat(
                (x) => x.filteredTasks,
                html<TaskItem, ExampleWorkspace>`
                  <example-task-item
                    :task=${(item) => item}
                    @task-toggle=${(item, c) => c.parent.toggleTask(item.id)}
                    @task-delete=${(item, c) => c.parent.deleteTask(item.id)}
                  ></example-task-item>
                `,
              )}
            </ul>
          `,
        )}
      </div>
    </div>

    <footer
      class="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500"
    >
      <span class="inline-flex items-center gap-1.5">
        <ui-icon name="code" size="13"></ui-icon>
        API Endpoint:
        <code class="text-slate-400">${() => env.VITE_API_BASE_URL}</code>
      </span>
      <span>Mode: <code class="text-slate-400">${() => env.MODE}</code></span>
    </footer>
  </section>
`;

@customElement({
  name: "example-workspace",
  template,
  shadowOptions: null,
})
export class ExampleWorkspace extends FASTElement {
  @attr public heading = "FAST v3 Task Workspace";

  @observable public tasks: TaskItem[] = [];
  @observable public activeFilter: TaskFilter = "all";
  @observable public draftTitle = "";
  @observable public draftPriority: TaskPriority = "medium";
  @observable public formError = "";
  @observable public isSyncing = false;
  @observable public dataSource: "api" | "fallback" = "fallback";

  public titleInput: HTMLInputElement | null = null;
  private abortController: AbortController | null = null;

  public get filteredTasks(): TaskItem[] {
    return filterTasks(this.tasks, this.activeFilter);
  }

  public get stats(): TaskStats {
    return computeTaskStats(this.tasks);
  }

  public override connectedCallback(): void {
    super.connectedCallback();
    const stored = loadStoredTasks();
    if (stored && stored.length > 0) {
      this.tasks = stored;
      return;
    }
    void this.syncFromApi();
  }

  public override disconnectedCallback(): void {
    this.abortController?.abort();
    super.disconnectedCallback();
  }

  public async syncFromApi(): Promise<void> {
    this.abortController?.abort();
    this.abortController = new AbortController();
    this.isSyncing = true;

    try {
      const result = await fetchInitialTasks(this.abortController.signal);
      this.tasks = result.tasks;
      this.dataSource = result.source;
      saveStoredTasks(this.tasks);
    } finally {
      this.isSyncing = false;
    }
  }

  public handleTitleInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.draftTitle = target.value;
    if (this.formError) {
      this.formError = "";
    }
  }

  public handlePriorityChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.draftPriority = target.value as TaskPriority;
  }

  public handleSubmit(event: Event): void {
    event.preventDefault();

    const parsed = createTaskSchema.safeParse({
      title: this.draftTitle,
      priority: this.draftPriority,
    });

    if (!parsed.success) {
      this.formError =
        parsed.error.issues[0]?.message ?? "Please check your task input.";
      this.focusComposer();
      return;
    }

    const created = createTaskRecord(parsed.data);
    this.tasks = [created, ...this.tasks];
    saveStoredTasks(this.tasks);
    this.draftTitle = "";
    this.formError = "";
    this.focusComposer();
  }

  public setFilter(filter: TaskFilter): void {
    this.activeFilter = filter;
  }

  public toggleTask(id: string): void {
    this.tasks = this.tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );
    saveStoredTasks(this.tasks);
  }

  public deleteTask(id: string): void {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    saveStoredTasks(this.tasks);
  }

  public focusComposer(): void {
    this.titleInput?.focus();
  }
}
