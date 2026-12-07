# AGENTS.md — FAST Element v3 Workspace Rules

## Stack & Architecture

- Core stack: `@microsoft/fast-element` v3, TypeScript strict, Vite, Tailwind CSS v4, and Zod v4.
- Path alias: always import internal modules via `@/*` (mapped to `./src/*`).
- Keep entry thin (`index.html`, `src/main.ts`, `src/app/app-root.ts`); never put feature logic in `src/main.ts`.
- Organize domain modules under `src/features/<feature>/{api,components,schemas,services,types}` with a barrel `index.ts`.
- Place reusable UI custom elements in `src/components/ui/`, env validation in `src/config/env.ts`, and class helpers in `src/utils/cn.ts`.

## FAST Element v3 Standards

- Use modern FAST v3 APIs ONLY: `FASTElement`, `@customElement`, `@attr`, `@observable`, `html`, `css`, `repeat`, `when`, `ref`.
- NEVER use deprecated `@microsoft/fast-components` or legacy `globalThis.FAST` v1/v2 APIs.
- Keep `"experimentalDecorators": true` and `"useDefineForClassFields": false` in `tsconfig.json` so decorator accessors are never shadowed.
- Update `@observable` arrays and objects immutably (`this.tasks = [...]`) so FAST reactivity triggers reliably.
- Register child custom elements by importing their modules before rendering parent templates.
- Clean up `AbortController`, timers, and external listeners inside `disconnectedCallback()`.
- Use Shadow DOM + `css` tagged templates (`:host`, `part`) for encapsulated UI primitives (`ui-*`).
- Use `shadowOptions: null` with `cn()` + Tailwind CSS v4 utility classes for layout and feature containers.
- Emit typed DOM events via `this.$emit("event-name", detail)` rather than mutating parent state directly.
- Render `lucide-static` SVGs safely via `DOMParser` inside `<ui-icon>`; avoid raw `innerHTML` bindings in templates.

## Validation, Environment & Security

- Validate all forms, API responses, and `import.meta.env` using `zod` (`safeParse`) before consumption.
- Never hardcode `--port` flags in `package.json`; Vite resolves `process.env.PORT > .env PORT > 5000` with `host: true`.
- Never commit `.env` or secrets; keep `.env.example` synchronized whenever adding `VITE_*` variables.

## Quality Gates & Git Workflow

- Before completing any change, run `npm run type-check`, `npm run lint`, and `npm run build` with zero errors.
- Format code with Prettier (`prettier-plugin-tailwindcss`) and obey ESLint flat config (`eslint.config.mjs`).
- Follow Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`); Husky and commitlint enforce hooks locally.
