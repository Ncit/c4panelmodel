# Dashboard & Workspace Overview

> **Scope**: `src/routes/(app)/dashboard/`

Provides the main dashboard landing page with recent projects and activity feed, plus sub-pages for project management, notifications, activity history, and templates.

## Architecture

- Root dashboard aggregates data from multiple sources using `Promise.all` for parallel fetching
- Sub-routes (activity, notifications, projects, templates) follow server/client split pattern
- All pages share `DashboardShell` with `DashboardNav` for consistent UI
- Server load functions use `parent()` to inherit workspace context
- Form actions use progressive enhancement with `$app/forms` enhance

## Routes

| Route | Description |
|-------|-------------|
| `/dashboard` | Recent projects and activity feed |
| `/dashboard/activity` | Full activity history |
| `/dashboard/notifications` | User notifications |
| `/dashboard/projects` | All projects list |
| `/dashboard/templates` | Project templates |
