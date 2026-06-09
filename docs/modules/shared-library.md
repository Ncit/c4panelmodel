# Shared Library & Core Utilities

> **Scope**: `src/lib/`

Provides shared UI components, state management, API clients, Supabase integration, server-side utilities, and C4 model constants for the application.

## Tech Stack

- Svelte 5 with `$state` runes for reactive stores
- Supabase (Postgres, Auth, Realtime, Storage) via `@supabase/ssr`
- Zod for runtime schema validation
- clsx + tailwind-merge for conditional class name merging
- dotenv for `.env` file loading in Vite dev mode

## Architecture

Organized into six sub-packages:

| Package | Description |
|---------|-------------|
| `components/` | UI widgets (canvas, layout, navigation, ui, widgets) |
| `stores/` | Svelte 5 reactive stores (toast, realtime, flow player, tag filter, command palette) |
| `supabase/` | Client factory with SSR cookie handling |
| `server/` | Server-only modules (auth, db, services, guards, schemas, validation) |
| `constants/` | C4 model type definitions, status metadata, valid connections |
| `utils/` | Utility functions (class merging, data conversion, export) |

## Entry Points

- `api.ts` — Client-side fetch helpers with CSRF token extraction
- `storage.ts` — Supabase Storage upload/download/delete helpers

## Server Services

The `server/services/` directory contains 17 service modules:

| Service | Description |
|---------|-------------|
| `ai.ts` | AI-powered description/summary generation |
| `csvExport.ts` | CSV export for model data |
| `decision.ts` | Architectural decision records |
| `diff.ts` | Version diff comparison |
| `draft.ts` | Draft fork/merge system |
| `export.ts` | Multi-format project export |
| `flow.ts` | Flow path management |
| `health.ts` | Architecture health checks |
| `implied.ts` | Implied connections detection |
| `sharing.ts` | Share link management |
| `tag.ts` | Tag operations |
| `technology.ts` | Technology stack, API key validation |
| `version.ts` | Version snapshots |
| `workspace.ts` | Workspace operations |
| `diagram.ts` | Diagram CRUD and node management |
| `model.ts` | Model objects and connections |
| `activity.ts` | Activity feed and audit logging |

## Dependency Direction

```
utils/constants (no internal deps)
       ↓
stores (depend on supabase client)
       ↓
server modules (depend on db layer and env config)
       ↓
api/storage (depend on supabase client)
```

Server-side code isolated in `server/` directory with explicit environment validation at module load time.
