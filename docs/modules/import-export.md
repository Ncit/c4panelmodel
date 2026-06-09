# Project Import & Export

> **Scope**: `src/routes/(app)/project/[projectId]/import/`, `export/`

Handles importing C4Panel JSON exports into new projects and exporting project models into multiple formats.

## Architecture

- **Import**: Form action validates JSON structure against `c4panel` format, delegates to `importProjectJSON` service which performs multi-step database transaction with topological sorting for parent-child dependencies
- **Export**: Client-side interface fetches previews from API endpoint and provides download links

## Supported Export Formats

| Format | Description |
|--------|-------------|
| JSON | Full C4Panel export |
| Mermaid | Mermaid.js diagram syntax |
| PlantUML | PlantUML diagram syntax |
| Structurizr | Structurizr DSL |
| Markdown | Documentation format |
| CSV | Spreadsheet format |

## Routes

| Route | Description |
|-------|-------------|
| `/import` | Upload JSON import |
| `/export` | Multi-format export |
