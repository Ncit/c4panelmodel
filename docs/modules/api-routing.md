# C4 Model API Routing Layer

> **Scope**: `src/routes/api/`

Orchestrates RESTful access to C4 architecture modeling resources through versioned and legacy-compatible route structures.

## Architecture

- SvelteKit file-system routing root for all API endpoints
- Three distinct subtrees:
  - `v1` — Canonical OpenAPI-documented model API
  - `projects` — Legacy/resource-specific operations including AI hooks
  - Misc — Cross-cutting utilities (health checks, search)
- API versioning via parallel route structures sharing underlying service logic
- Centralized documentation at `/api/v1/openapi`

## Sub-Modules

| Module | Description |
|--------|-------------|
| [REST API v1](../rest-api.md) | Versioned REST API |
| [Project Resource APIs](./project-apis.md) | Objects, connections, flows, tags, versions |
| [Miscellaneous APIs](./misc-apis.md) | Health, search, positions, drilldown |
