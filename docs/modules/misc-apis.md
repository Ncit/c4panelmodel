# Miscellaneous API Endpoints

> **Scope**: `src/routes/api/diagrams/`, `health/`, `objects/`, `search/`

Provides health probes, global search, diagram node management, object drilldown, and position persistence for the C4 modeling application.

## Architecture

- SvelteKit route-based API using `+server.ts` files with typed `RequestHandler` exports
- Health endpoints perform database connectivity checks
- Search endpoint enforces authentication and filters by workspace membership
- Diagram endpoints delegate to `$lib/server/services/diagram`
- All mutating endpoints use centralized error handling

## Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/health` | Liveness probe |
| `GET /api/health/ready` | Readiness probe (DB check) |
| `GET /api/search` | Global search (projects, objects, diagrams) |
| `POST /api/diagrams/[id]/nodes` | Add node to diagram |
| `POST /api/diagrams/[id]/positions` | Save node positions |
| `GET /api/objects/[id]/drilldown` | Get or create child diagram |

## Search

The search endpoint queries:
- Projects (case-insensitive name matching)
- Model objects (partial name/description matching)
- Diagrams (name matching)

All results filtered by workspace membership.
