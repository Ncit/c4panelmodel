# Onboarding & Welcome Flow

> **Scope**: `src/routes/(app)/onboarding/`, `src/routes/(app)/welcome/`

Handles new user onboarding by presenting a welcome screen and guiding workspace creation with server-side validation and redirection.

## Architecture

- **Welcome Page**: `src/routes/(app)/welcome/+page.svelte` provides static welcome view with navigation
- **Workspace Creation**: Form UI in `+page.svelte`, server actions in `+page.server.ts` for validation, workspace creation via `$lib/server/services/workspace`, cookie setting, and redirect to dashboard

## Routes

| Route | Description |
|-------|-------------|
| `/welcome` | Welcome screen for new users |
| `/onboarding/workspace` | Workspace creation form |
