# Project Home & Layout

> **Scope**: `src/routes/(app)/project/[projectId]/`

Provides the project dashboard with statistics and recent diagrams, while enforcing access control and loading shared layout data.

## Architecture

- **Dashboard UI**: `+page.svelte` renders stats and recent diagrams using `ProjectShell`
- **Data Fetching**: `+page.server.ts` aggregates counts (objects, connections, diagrams, flows) and recent diagrams via Prisma
- **Shared Layout**: `+layout.server.ts` enforces access via `requireProjectAccess`, loads sibling projects for navigation, and fetches all diagrams for side panel

## Dependencies

- Server loaders: `$lib/server/db`, `$lib/server/guards`
- UI: `$lib/components`, constants
