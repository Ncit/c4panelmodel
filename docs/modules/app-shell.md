# Application Shell

> **Scope**: `src/`

Orchestrates a secure, multi-tenant C4 modeling environment by unifying authentication, domain-specific API routing, and shared UI utilities through a centralized server-side middleware pipeline.

## Architecture

- **Centralized Security Pipeline**: `src/hooks.server.ts` enforces CSRF validation, rate limiting, and Supabase session resolution for all requests
- **Shared Context Propagation**: Auth state and security tokens propagated via `event.locals` and layout load functions
- **Unified API Contract**: `src/lib/api.ts` client and `src/routes/api/` enforce RESTful patterns with automatic CSRF protection

## Conventions

- All state-changing API requests automatically include CSRF tokens validated by the central server hook
- Server-side data fetching uses `+page.server.ts` or `+layout.server.ts` pattern to leverage pre-resolved user context from `locals`
