# Project Settings & Sharing

> **Scope**: `src/routes/(app)/project/[projectId]/settings/`, `sharing/`

Manages project lifecycle operations and generates revocable read-only share links for diagrams or entire projects.

## Architecture

Two SvelteKit route modules:

- **Settings**: Administrative project metadata/lifecycle (ADMIN/OWNER role)
- **Sharing**: Public share links management (EDITOR role)

Server-side logic uses Prisma with `requireProjectAccess` guards. Client-side wraps in `ProjectShell` with progressive form submission.

## Routes

| Route | Description |
|-------|-------------|
| `/settings` | Project name, description, archive, delete |
| `/sharing` | Create/revoke share links |

## Actions

### Settings
- `update` — Update name/description
- `archive` — Archive project
- `delete` — Delete project (redirects to dashboard)

### Sharing
- `createLink` — Generate share link with optional expiry
- `revokeLink` — Deactivate share link
