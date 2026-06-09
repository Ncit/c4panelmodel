# C4 Panel Model

A collaborative, browser-based **C4-model software-architecture diagramming tool** — an open clone of [IcePanel.io](https://icepanel.io). Model your systems, draw C4 diagrams with drill-down navigation, document flows, and export to a dozen formats.

Built with **SvelteKit 2 + Svelte 5**, **SvelteFlow** for the canvas, **Prisma 7 + PostgreSQL** for persistence, and **Tailwind CSS v4**.

> **Project Wiki** — [Architecture](./docs/architecture.md) · [Setup & Commands](./docs/setup.md) · [Coding Conventions](./docs/conventions.md) · [REST API](./docs/rest-api.md) · [MCP Server](./docs/mcp-server.md) · [All Modules →](./docs/README.md)

---

## Features

### Core (fully working)
- **Auth** — email/password with scrypt hashing and server-side sessions (30-day TTL, sliding refresh).
- **Workspaces & projects** — multi-tenant model with role-based access (Viewer → Editor → Admin → Owner).
- **C4 diagram editor** — drag-and-drop canvas (SvelteFlow) with Actor / System / Container / Component / Group / Store objects, typed connections, and a 12-handle node model.
- **Drill-down navigation** — double-click a System/Container/Component to open (or auto-create) its child diagram, with a clickable breadcrumb. Mirrors the C4 Context → Container → Component → Code hierarchy.
- **Model browser** — a project-wide tree of every object independent of any single diagram.
- **Properties panel** — live-edit object/connection name, description, technologies, tags, status.
- **Export / import** — JSON (full, round-trippable), Mermaid, PlantUML (C4), Structurizr DSL, Markdown, and CSV. JSON import re-creates a project with id remapping.

### Supporting features (working)
- **Tags** — tag groups with palette-cycled colors and per-tag usage counts.
- **Technologies** — project-scoped, categorized technology catalog.
- **Comments** — typed discussion threads (comment / question / issue / idea) with resolve.
- **Flows** — ordered, step-by-step walkthroughs of a diagram with reorder and in-browser **playback**.
- **Versions** — point-in-time JSON snapshots; restore creates a new project non-destructively.
- **Sharing** — create/revoke read-only share links (with optional expiry).
- **Command palette** — `Ctrl/⌘ + K` global search across projects, diagrams, and objects.
- **Project settings** — rename, archive/restore, and delete (with typed confirmation).

### Scaffolded for later
- Workspace billing / analytics / teams pages (navigable stubs).
- Public share viewing at `/share/<token>` (links are stored & managed; the public viewer is a future iteration).

---

## Tech stack

| Layer       | Choice |
|-------------|--------|
| Framework   | SvelteKit 2 (Svelte 5 runes), `adapter-node` |
| Canvas      | `@xyflow/svelte` (SvelteFlow) 1.6 |
| Styling     | Tailwind CSS v4 (`@tailwindcss/vite`) |
| ORM / DB    | Prisma 7 (new `prisma-client` ESM generator) + PostgreSQL 16, driver-adapter `@prisma/adapter-pg` |
| Auth        | Custom sessions, `@oslojs/crypto` + `@oslojs/encoding` |
| Icons       | `@lucide/svelte` |
| Build       | Vite 6 |

---

## Getting started

### Prerequisites
- Node 20+ and **pnpm**
- Docker (for PostgreSQL)

### Setup

```bash
pnpm install

# 1. Start Postgres (host port 5433, see docker-compose.yml)
pnpm db:up

# 2. Apply the schema and generate the client
pnpm db:push
pnpm db:generate

# 3. Seed demo data (a workspace + the "Internet Banking" sample project)
pnpm db:seed

# 4. Run the dev server
pnpm dev          # → http://localhost:5173
```

### Demo login
```
email:    demo@c4panel.dev
password: Password1
```

---

## Project scripts

| Script              | Purpose |
|---------------------|---------|
| `pnpm dev`          | Start the dev server (port 5173) |
| `pnpm build`        | Production build (`adapter-node`) |
| `pnpm check`        | `svelte-check` type-checking |
| `pnpm db:up` / `db:down` | Start / stop the Postgres container |
| `pnpm db:push`      | Push the Prisma schema to the DB |
| `pnpm db:seed`      | Seed demo data |
| `pnpm db:studio`    | Open Prisma Studio |

> If `pnpm check`/`dev` aborts on an esbuild build-script approval prompt, run
> `pnpm config set verify-deps-before-run false` once. To type-check directly:
> `pnpm exec svelte-kit sync && pnpm exec svelte-check --tsconfig ./tsconfig.json`.

---

## Architecture

```
src/
├─ hooks.server.ts            # populates locals.user from the session cookie
├─ routes/
│  ├─ (auth)/                 # login, register, reset-password
│  ├─ (app)/                  # authed area (guarded by (app)/+layout.server.ts)
│  │  ├─ dashboard/           # home, projects, templates, activity, notifications
│  │  ├─ workspace/[id]/      # settings, members, teams, billing, analytics
│  │  └─ project/[id]/        # overview, diagram editor, model, flows, tags,
│  │                          #   technologies, versions, comments, sharing,
│  │                          #   export, import, settings
│  ├─ api/                    # REST endpoints (objects, connections, positions,
│  │                          #   drilldown, export, search)
│  └─ +error.svelte           # 403 / 404 / 500
└─ lib/
   ├─ server/
   │  ├─ db/                   # Prisma singleton (+ generated client)
   │  ├─ auth.ts, guards.ts    # sessions + role checks
   │  └─ services/             # workspace, project, model, diagram, flow, export
   ├─ components/              # ui/, layout/, canvas/, navigation/
   ├─ constants/c4.ts          # object types, colors, valid connections, levels
   ├─ stores/                  # toast, commandPalette (Svelte 5 .svelte.ts)
   └─ utils/converters.ts      # Mermaid / PlantUML / Structurizr / CSV / Markdown
```

### Data model
The C4 model lives in `prisma/schema.prisma`: `Workspace → Project → ModelObject` (self-referential parent/child for drill-down), `Connection`, `Diagram`/`DiagramNode`/`DiagramEdge` (a diagram is a *view* over the shared model), plus `Flow`/`FlowStep`, `TagGroup`/`Tag`, `Technology`, `Version`, `ShareLink`, `Comment`, and `Activity`.

A key idea borrowed from IcePanel: **the model is shared, diagrams are views**. The same `ModelObject` can appear on many diagrams; editing it updates everywhere.

---

## Notes
- Postgres runs on host port **5433** to avoid clashing with a local 5432.
- Prisma 7 keeps the datasource URL in `prisma.config.ts` (not the schema) and uses a driver adapter.
- This is an educational clone for architecture-modeling workflows; it is not affiliated with IcePanel.
