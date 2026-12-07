import { customElement, FASTElement, html } from "@microsoft/fast-element";
import "@/components/ui";
import "@/features/example";

const template = html<AppRoot>`
  <main
    class="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-950/40 via-slate-950 to-slate-950 px-4 py-12 sm:px-6 lg:px-8"
  >
    <example-workspace heading="FAST Element v3 Workspace"></example-workspace>
  </main>
`;

@customElement({
  name: "app-root",
  template,
  shadowOptions: null,
})
export class AppRoot extends FASTElement {}
