# Workspace Management & Administration

> **Scope**: `src/routes/(app)/workspace/`

Provides workspace-level administration including member management, settings configuration, SSO/SAML integration, API key generation, and webhook management.

## Tech Stack

- SvelteKit nested routing with role-based access
- `$lib/server/guards` for role enforcement
- `$lib/server/services/workspace` for business logic

## Architecture

- **Layout-based data loading**: `+layout.server.ts` enforces role-based access via `requireWorkspaceRole` and provides workspace metadata
- **Route structure**: Nested routing under `[workspaceId]` with dedicated pages for each admin area
- **Server-side actions pattern**: Named `Actions` objects handle form submissions with role guards
- **Shared layout wrapper**: All pages wrapped in `<WorkspaceShell>` for consistent navigation

## Routes

| Route | Description |
|-------|-------------|
| `/settings` | General settings, SSO, API keys, webhooks |
| `/members` | Member management (invite, roles, remove) |
| `/teams` | Team organization |
| `/billing` | Subscription and billing |
| `/analytics` | Usage analytics |

## Settings Tabs

| Tab | Description |
|-----|-------------|
| General | Workspace name, description |
| SSO/SAML | SAML 2.0, OIDC, Google, Azure AD, SCIM |
| API Keys | Bearer token generation |
| Webhooks | Event webhook URLs |

## Actions

- `update` — Update workspace settings
- `updateSso` — Configure SSO provider
- `createApiKey` — Generate `c4pm_` prefixed API key (SHA-256 hashed)
- `createWebhook` — Create event webhook
