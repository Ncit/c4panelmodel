# C4 Panel Model — Project Wiki

A multi-tenant C4 architecture modeling platform built with SvelteKit, SvelteFlow, Prisma, and Supabase.

## Table of Contents

| Document | Description |
|----------|-------------|
| [Architecture](./architecture.md) | High-level system architecture and design patterns |
| [Setup & Commands](./setup.md) | Development environment setup and build scripts |
| [Coding Conventions](./conventions.md) | Coding standards and patterns used across the project |
| [REST API v1](./rest-api.md) | REST API documentation |
| [MCP Server](./mcp-server.md) | Model Context Protocol server for AI tools |

## Module Documentation

| Module | Scope | Description |
|--------|-------|-------------|
| [Platform Orchestrator](./modules/orchestrator.md) | Root config files | Deployment hub, Prisma schema, Docker, MCP server |
| [Application Shell](./modules/app-shell.md) | `src/` | Auth pipeline, shared context, unified API contract |
| [Authenticated Shell](./modules/authenticated-shell.md) | `src/routes/(app)/` | Access control, workspace context, layout |
| [Auth Routes](./modules/auth-routes.md) | `src/routes/(auth)/` | Login, registration, email verification, password reset |
| [Dashboard](./modules/dashboard.md) | `src/routes/(app)/dashboard/` | Dashboard landing, activity feed, project management |
| [Onboarding](./modules/onboarding.md) | `src/routes/(app)/onboarding/` | Welcome screen and workspace creation |
| [User Profile](./modules/profile.md) | `src/routes/(app)/profile/` | Profile, avatar, theme preferences |
| [Project Editor](./modules/project-editor.md) | `src/routes/(app)/project/` | Project-level editing and collaboration |
| [Project Home](./modules/project-home.md) | `src/routes/(app)/project/[projectId]/` | Dashboard stats and diagram list |
| [Flow Builder](./modules/flow-builder.md) | `src/routes/(app)/project/[projectId]/flows/` | Flow creation, editing, and playback |
| [Project Metadata](./modules/project-metadata.md) | `src/routes/(app)/project/[projectId]/tags/` | Tags, technologies, versions |
| [Import & Export](./modules/import-export.md) | `src/routes/(app)/project/[projectId]/import/` | JSON import and multi-format export |
| [Settings & Sharing](./modules/settings-sharing.md) | `src/routes/(app)/project/[projectId]/settings/` | Project lifecycle and share links |
| [Workspace Admin](./modules/workspace-admin.md) | `src/routes/(app)/workspace/` | Members, settings, SSO, API keys, webhooks |
| [API Routing Layer](./modules/api-routing.md) | `src/routes/api/` | RESTful API structure and versioning |
| [Project Resource APIs](./modules/project-apis.md) | `src/routes/api/projects/` | Objects, connections, flows, tags, versions |
| [Miscellaneous APIs](./modules/misc-apis.md) | `src/routes/api/diagrams/` | Health, search, positions, drilldown |
| [Shared Library](./modules/shared-library.md) | `src/lib/` | UI components, stores, services, utilities |
