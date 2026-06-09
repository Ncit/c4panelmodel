# MCP Server

The Model Context Protocol (MCP) server provides AI tool integration for Cursor, Claude Desktop, and GitHub Copilot.

## Overview

The MCP server exposes 12 tools for interacting with the C4 model database:

| Tool | Description |
|------|-------------|
| `list_landscapes` | List all landscapes in workspace |
| `list_objects` | List model objects |
| `get_object` | Get detailed object information |
| `create_object` | Create new model object |
| `list_connections` | List connections between objects |
| `create_connection` | Create new connection |
| `list_diagrams` | List diagrams |
| `list_flows` | List flow paths |
| `list_tags` | List tags |
| `list_decision_records` | List architectural decisions |
| `list_technologies` | List technology stack |

## Configuration

### Cursor / Claude Desktop

Create or update `mcp.json`:

```json
{
  "mcpServers": {
    "c4panelmodel": {
      "command": "npx",
      "args": ["tsx", "mcp/index.ts"],
      "cwd": "/path/to/c4panelmodel",
      "env": {
        "DATABASE_URL": "postgresql://postgres:postgres@localhost:5432/c4panel"
      }
    }
  }
}
```

### GitHub Copilot

Add to your VS Code settings:

```json
{
  "github.copilot.chat.mcp.servers": [
    {
      "name": "c4panelmodel",
      "command": "npx",
      "args": ["tsx", "mcp/index.ts"],
      "env": {
        "DATABASE_URL": "postgresql://postgres:postgres@localhost:5432/c4panel"
      }
    }
  ]
}
```

## Running Standalone

```bash
pnpm mcp
```

## Example AI Prompt

With the MCP server configured, you can ask AI assistants:

> "List all Software Systems in the C4 model and describe their connections"

The AI will use the `list_objects` and `list_connections` tools to gather information and provide an intelligent response.
