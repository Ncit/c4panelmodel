# Project Resource API Endpoints

> **Scope**: `src/routes/api/projects/`

RESTful API routes for managing C4 model project resources including objects, connections, flows, tags, versions, exports, and AI-assisted analysis.

## Architecture

- File-based routing under `[projectId]/` with nested resource paths
- Each endpoint is a `+server.ts` file exporting typed `RequestHandler` functions
- Authentication via `requireUser(locals)` and `requireProjectAccess` guards
- Business logic delegated to service layer modules
- Input validation via Zod schemas from `$lib/server/schemas`
- Centralized error handling through `handleApiError`

## Endpoints

| Endpoint | Description |
|----------|-------------|
| `/api/projects/[id]/objects` | Model objects CRUD |
| `/api/projects/[id]/connections` | Connections CRUD |
| `/api/projects/[id]/connections/[connId]/tags` | Connection tag assignment |
| `/api/projects/[id]/flows` | Flow management |
| `/api/projects/[id]/flows/[flowId]/steps` | Flow steps management |
| `/api/projects/[id]/tags` | Tag management |
| `/api/projects/[id]/versions` | Version snapshots |
| `/api/projects/[id]/export` | Multi-format export |
| `/api/projects/[id]/ai` | AI-assisted analysis |

## Request Patterns

Two dispatch patterns:

1. **Standard REST verbs**: POST (create), PATCH (update), DELETE (remove) on resource routes
2. **Action-based multiplexing**: POST with `{ action }` in body selects sub-operations (used in flows, versions, tags)

## Response Format

```typescript
// Success
return json({ data: result });

// Error
return handleApiError(error, { method, path });
```
