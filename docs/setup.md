# Setup & Commands

## Prerequisites

- Node.js 18+
- pnpm 8+
- Docker & Docker Compose (for Supabase stack)
- PostgreSQL (provided via Supabase Docker)

## Quick Start

### 1. Clone and Install

```bash
git clone git@gitverse.ru:ncit/c4panelmodel.git
cd c4panelmodel
pnpm install
```

### 2. Start Supabase Stack

```bash
# Full Supabase setup (first time)
./setup-supabase.sh

# Or manually via Docker Compose
cd supabase
docker compose up -d
```

### 3. Database Setup

```bash
# Push schema changes to database
pnpm db:push

# Run migrations
pnpm db:migrate

# Seed with sample data
pnpm db:seed

# Generate Prisma client
pnpm db:generate
```

### 4. Start Development Server

```bash
pnpm dev
```

The app will be available at `http://localhost:5173`.

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm db:push` | Push Prisma schema to database |
| `pnpm db:migrate` | Run database migrations |
| `pnpm db:seed` | Seed database with sample data |
| `pnpm db:generate` | Generate Prisma client |
| `pnpm db:studio` | Open Prisma Studio |
| `pnpm test` | Run test suite |
| `pnpm check` | Run svelte-check type analysis |
| `pnpm mcp` | Start MCP server for AI tools |

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/c4panel"

# Supabase
PUBLIC_SUPABASE_URL="http://localhost:8000"
PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"

# Optional: AI Features
AI_API_URL="https://api.openai.com/v1"
AI_API_KEY="your-api-key"
AI_MODEL="gpt-4"
```

## MCP Server

The MCP server provides AI tool integration for Cursor, Claude Desktop, and GitHub Copilot:

```bash
# Start standalone
pnpm mcp

# Or configure in your IDE (mcp.json)
{
  "mcpServers": {
    "c4panelmodel": {
      "command": "npx",
      "args": ["tsx", "mcp/index.ts"],
      "cwd": ".",
      "env": {
        "DATABASE_URL": "postgresql://postgres:postgres@localhost:5432/c4panel"
      }
    }
  }
}
```

## Docker Deployment

```bash
# Build Docker image
docker build -t c4panelmodel .

# Run with Docker Compose
docker compose up -d
```

## Testing

```bash
# Run all tests
pnpm test

# Run specific test file
pnpm test tests/unit/auth.test.ts
```
