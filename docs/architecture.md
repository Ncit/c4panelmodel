# Architecture

## System Overview

The C4 Panel Model is a multi-tenant architecture modeling platform that unifies authentication, domain-specific API routing, and shared UI utilities through a centralized server-side middleware pipeline.

### Core Architecture Patterns

**Centralized Security Pipeline**
The `src/hooks.server.ts` file acts as the primary orchestrator, enforcing CSRF validation, rate limiting, and Supabase session resolution for all incoming requests before they reach any child route module.

**Shared Context Propagation**
Authentication state and security tokens are resolved at the edge (hooks) and propagated to child modules via `event.locals` and layout load functions, ensuring consistent access control across auth, app, and API routes.

**Unified API Contract**
The `src/lib/api.ts` client and `src/routes/api/` structure enforce a consistent RESTful pattern for C4 model resources, with the hooks layer providing automatic CSRF protection for all state-changing API calls.

### Infrastructure

- **Runtime**: SvelteKit 2 + Svelte 5 (runes mode) on Node.js
- **Database**: PostgreSQL via Supabase (Supavisor connection pooler)
- **ORM**: Prisma 7 with `@prisma/adapter-pg` driver adapter
- **Auth**: Supabase Auth with SSR cookie handling (`@supabase/ssr`)
- **Realtime**: Supabase Realtime for collaborative editing
- **Canvas**: SvelteFlow (`@xyflow/svelte`) for diagram rendering
- **AI Integration**: MCP server using `@modelcontextprotocol/sdk`

### Deployment Model

The root module acts as the deployment and configuration hub:
- Wires the SvelteKit application to external infrastructure via `docker-compose.yml`
- Enforces a shared data contract through `prisma/schema.prisma`
- Infrastructure isolation by delegating auth/realtime to external Supabase stack
- MCP server operates as a sidecar process sharing the same Prisma client

### Data Flow

```
Client → hooks.server.ts (CSRF, rate limit, auth)
       → Layout loaders (workspace context, permissions)
       → Page loaders (route-specific data)
       → API routes → Service layer → Prisma → PostgreSQL
```

### Module Hierarchy

```
Platform Orchestrator (root)
├── Application Shell (src/)
│   ├── Authenticated Shell (routes/(app)/)
│   │   ├── Dashboard
│   │   ├── Onboarding
│   │   ├── User Profile
│   │   ├── Project Editor
│   │   │   ├── Project Home
│   │   │   ├── Flow Builder
│   │   │   ├── Project Metadata
│   │   │   ├── Import & Export
│   │   │   └── Settings & Sharing
│   │   └── Workspace Admin
│   └── Auth Routes (routes/(auth)/)
├── API Routing Layer (routes/api/)
│   ├── REST API v1 (routes/api/v1/)
│   ├── Project Resource APIs (routes/api/projects/)
│   └── Miscellaneous APIs (routes/api/diagrams/, health/, search/)
└── Shared Library (src/lib/)
    ├── UI Components
    ├── Reactive Stores
    ├── Server Services (17 modules)
    ├── Constants (C4 model types)
    └── Utilities
```
