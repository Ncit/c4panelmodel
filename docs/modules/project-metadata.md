# Project Metadata Management

> **Scope**: `src/routes/(app)/project/[projectId]/tags/`, `technologies/`, `versions/`

Manages project-level metadata including tags, technologies, and version snapshots for C4 model objects.

## Architecture

Three parallel SvelteKit route modules, each with `+page.server.ts` (load + actions) and `+page.svelte` (UI):

- Server-side data access via Prisma with `requireProjectAccess` guard (EDITOR role)
- All mutations use SvelteKit form actions with progressive enhancement
- Versions module delegates to `$lib/server/services/export` for snapshot/restore logic

## Routes

| Route | Description |
|-------|-------------|
| `/tags` | Tag management (create, rename, delete) |
| `/technologies` | Technology stack management |
| `/versions` | Version snapshots and restore |

## Shared Layout

All three pages wrapped in `ProjectShell` for consistent navigation context.
