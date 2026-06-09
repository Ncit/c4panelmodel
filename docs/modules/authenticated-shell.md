# Authenticated Application Shell

> **Scope**: `src/routes/(app)/`

Orchestrates the authenticated user experience by enforcing global access control, resolving workspace context, and providing a consistent layout with shared UI utilities across all child modules.

## Architecture

- **Authentication Enforcement**: Root layout (`+layout.server.ts`) redirects unauthenticated requests to `/login` before any child module loads
- **Workspace Context Resolution**: Persists active workspace using priority chain (URL param → cookie → default), injecting `currentWorkspaceId` and `workspaces` into shared load data
- **Global UI Shell**: `+layout.svelte` renders persistent `CommandPalette` and handles global keyboard shortcuts (Ctrl/Cmd+K)

## Conventions

- All child routes inherit authentication context from parent layout
- Workspace switching updates cookies for session persistence
