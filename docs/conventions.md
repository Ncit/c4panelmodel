# Coding Conventions

## Security

- All state-changing API requests automatically include CSRF tokens validated by the central server hook
- API key authentication uses Bearer token scheme with SHA-256 hashing
- Rate limiting enforced on auth endpoints (IP + email based)
- Environment variables validated at module load time via Zod schemas

## Route Patterns

### Server-Side Data Loading

- Server-side data fetching consistently uses the `+page.server.ts` or `+layout.server.ts` pattern to leverage pre-resolved user context from `locals`
- Load functions use `parent()` to inherit workspace context from the layout hierarchy
- Parallel data fetching with `Promise.all` for independent queries

### Form Actions

- All mutations use SvelteKit form actions with progressive enhancement (`use:enhance`)
- Input validation via Zod schemas imported from `$lib/server/schemas`
- Redirect after successful mutations (e.g., project creation redirects to diagram editor)
- Server actions access `locals.supabase` for authentication operations

### API Endpoints

- Typed `RequestHandler` exports (GET, POST, PATCH, DELETE)
- Authentication via `requireUser(locals)` guard
- Authorization via `requireProjectAccess(userId, projectId, role)` guard
- Centralized error handling through `handleApiError(err, { method, path })`
- Response format: `json()` helper for consistent JSON responses

## Svelte 5 Patterns

### Runes Mode

- Use `$state()` for reactive state variables
- Use `$derived()` for computed values
- Use `$effect()` for side effects
- Use `$props()` for component props

### Component Patterns

- No `class:` directives on components (Svelte 5 limitation) — use conditional class props instead
- Wrap content in shell components (`ProjectShell`, `DashboardShell`, `WorkspaceShell`) for consistent layout
- Use `use:enhance` for progressive form submission

## Prisma Patterns

- Use `$lib/server/db` for database access (singleton PrismaClient)
- Use `PrismaPg` adapter for driver adapters pattern
- Prefer `select` over `include` for performance
- Use transactions for multi-table operations

## TypeScript

- Strict mode enabled
- Use SvelteKit's `$types` module for generated types
- Avoid `any` — use proper Prisma types from generated client

## Error Handling

```typescript
// API endpoints
try {
  const result = await service.doSomething(id);
  return json(result);
} catch (error) {
  return handleApiError(error, { method: 'GET', path: '/api/example' });
}
```

## Testing

- Vitest for unit and integration tests
- Tests located in `tests/` directory
- Use `$lib/server/db` mock for database-dependent tests

## File Organization

```
src/routes/(app)/module-name/
├── +page.server.ts    # Load functions, form actions
└── +page.svelte       # UI component

src/lib/
├── components/        # UI components
│   ├── canvas/        # Diagram canvas components
│   ├── layout/        # Layout shells
│   ├── navigation/    # Navigation components
│   ├── ui/            # Reusable UI widgets
│   └── widgets/       # Feature widgets
├── server/            # Server-only code
│   ├── services/      # Business logic (17 modules)
│   ├── db.ts          # Prisma client
│   ├── guards.ts      # Auth guards
│   └── schemas.ts     # Zod schemas
├── stores/            # Reactive stores
├── constants/         # C4 model types
└── utils/             # Shared utilities
```
