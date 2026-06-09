# Flow Builder & Playback

> **Scope**: `src/routes/(app)/project/[projectId]/flows/`

Manages creation, editing, and interactive playback of step-by-step walkthroughs for C4 diagrams.

## Tech Stack

- SvelteKit route-level code splitting
- Svelte 5 runes (`$state`, `$derived`, `$effect`) for playback engine
- `$lib/server/services/flow` for Prisma-based CRUD

## Architecture

- Paired `+page.svelte` (UI) and `+page.server.ts` (data/actions) files
- Server logic delegates to `$lib/server/services/flow` for CRUD operations
- Access control via `requireProjectAccess` guard
- Client-side playback engine with step highlighting and auto-advance

## Routes

| Route | Description |
|-------|-------------|
| `/flows` | List all flows |
| `/flows/[flowId]` | Edit/play flow |
