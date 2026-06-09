# Platform Orchestrator

> **Scope**: Root configuration files, Docker, Prisma, MCP

Orchestrates a multi-tenant C4 modeling environment by unifying Supabase-backed persistence, Prisma schema management, and an MCP server for AI-driven model interaction.

## Tech Stack

- TypeScript runtime
- Prisma ORM for PostgreSQL
- Vitest for testing
- Supabase for external auth/database
- Model Context Protocol (MCP) SDK for AI integration

## Architecture

- The root module acts as the deployment and configuration hub, wiring the SvelteKit application to external infrastructure via `docker-compose.yml`
- Enforces a shared data contract through `prisma/schema.prisma` that defines the domain model for both the application and MCP server
- Infrastructure isolation by delegating authentication and real-time capabilities to external Supabase stack
- MCP server operates as a sidecar process sharing the same Prisma client generation and database connection strategy

## Setup

The platform requires a two-stage startup:
1. Initialize external Supabase stack via `setup-supabase.sh` or manual Docker Compose
2. Run local database migrations and seeding via `pnpm db:migrate` and `pnpm db:seed`
3. Launch the application or MCP server

## Files

| File | Purpose |
|------|---------|
| `package.json` | Scripts and dependencies |
| `prisma/schema.prisma` | Domain model definition |
| `docker-compose.yml` | Infrastructure services |
| `Dockerfile` | Application container |
| `mcp/index.ts` | MCP server implementation |
| `mcp.json` | MCP IDE configuration |
| `setup-supabase.sh` | Supabase initialization script |
| `svelte.config.js` | SvelteKit configuration |
| `vite.config.ts` | Vite bundler configuration |
