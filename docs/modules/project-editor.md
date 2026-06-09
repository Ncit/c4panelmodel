# Project Editor Orchestrator

> **Scope**: `src/routes/(app)/project/`

Orchestrates project-level editing, metadata management, and collaboration features by enforcing shared access control and providing consistent layout context across all sub-modules.

## Architecture

- **Centralized Access Control**: Root `+layout.server.ts` enforces project-level access via `requireProjectAccess` and injects user's role and `canEdit` status into every child route
- **Shared Layout Context**: Provides consistent data context (project details, sibling projects, diagram lists) to all nested routes
- **Route Composition**: Acts as container for specialized sub-modules (Flow Builder, Metadata, Settings, Import/Export)

## Sub-Modules

| Module | Description |
|--------|-------------|
| [Project Home](./project-home.md) | Dashboard stats and diagram list |
| [Flow Builder](./flow-builder.md) | Flow creation, editing, playback |
| [Project Metadata](./project-metadata.md) | Tags, technologies, versions |
| [Import & Export](./import-export.md) | JSON import, multi-format export |
| [Settings & Sharing](./settings-sharing.md) | Project lifecycle and share links |
