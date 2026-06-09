# Technical Architecture: C4 Diagramming Tool

## Overview

Web + Desktop application for architecture diagramming (IcePanel analog) with cloud authentication and sync.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Supabase (Self-hosted)                   │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────────────┐   │
│  │  Auth   │ │Database │ │ Storage │ │ Realtime (sync) │   │
│  └─────────┘ └─────────┘ └─────────┘ └─────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                    ▲                    ▲
                    │                    │
         ┌──────────┴──────────┐         │
         │                     │         │
    ┌────┴────┐          ┌─────┴───┐     │
    │   Web   │          │ Desktop │     │
    │   App   │          │ (Tauri) │     │
    │         │          │         │     │
    │ Online  │          │ Offline │─────┘
    │  only   │          │ + Sync  │ (when online)
    └─────────┘          └─────────┘
                              │
                         ┌────┴────┐
                         │ SQLite  │
                         │ (cache) │
                         └─────────┘
```

## Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend Framework** | SvelteKit | SSR for web, shared codebase |
| **Canvas Rendering** | Konva.js | Diagram rendering, interactions |
| **UI Styling** | Tailwind CSS | Rapid UI development |
| **Desktop Runtime** | Tauri | Lightweight, Rust backend |
| **Web Database** | Supabase (self-hosted) | Auth, data, real-time, storage |
| **Desktop Database** | SQLite | Local storage, offline support |
| **State Management** | Svelte stores | Reactive state |

## Why These Choices

### Konva.js over Pixi.js
- Built-in groups (natural fit for C4 containers)
- Simpler API, faster development
- Built-in zoom, pan, hit detection
- Good performance for hundreds of nodes
- Easier to debug and maintain

### Tauri over Electron
| | Electron | Tauri |
|---|----------|-------|
| Bundle size | ~150MB | ~10MB |
| Memory | ~200MB+ | ~50MB |
| Startup | Slow | Fast |
| Security | Lower | Higher (Rust) |

### Supabase (self-hosted)
- Full control over data
- Built-in auth, real-time, storage
- PostgreSQL underneath
- Open source

### SQLite for Desktop
- Zero setup, single file
- Fast, reliable
- Works offline
- Easy backup (copy file)

## Project Structure

```
project/
├── src/
│   ├── lib/
│   │   ├── canvas/           # Konva diagram logic
│   │   │   ├── nodes/        # C4 node types
│   │   │   ├── connections/  # Edge rendering
│   │   │   ├── zoom/         # Semantic zoom
│   │   │   └── selection/    # Multi-select
│   │   ├── components/       # Svelte UI components
│   │   ├── stores/           # State management
│   │   ├── auth/
│   │   │   ├── index.ts      # Unified auth API
│   │   │   ├── web.ts        # Supabase auth
│   │   │   └── desktop.ts    # Desktop OAuth flow
│   │   ├── db/
│   │   │   ├── index.ts      # Unified DB adapter
│   │   │   ├── supabase.ts   # Web database
│   │   │   └── sqlite.ts     # Desktop database
│   │   └── sync/
│   │       ├── index.ts      # Sync manager
│   │       ├── queue.ts      # Offline queue
│   │       └── realtime.ts   # Real-time collaboration
│   ├── routes/               # SvelteKit pages
│   └── app.html
├── src-tauri/                # Tauri/Rust backend
│   ├── src/
│   │   └── main.rs
│   └── tauri.conf.json
├── package.json
└── svelte.config.js
```

## Platform Detection

```typescript
// src/lib/platform.ts
export const isDesktop = '__TAURI__' in window;
export const isWeb = !isDesktop;
```

## Database Schema

```sql
-- projects
CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- diagrams (multiple per project)
CREATE TABLE diagrams (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES projects(id),
  name TEXT NOT NULL,
  type TEXT, -- 'system_landscape', 'container', 'component'
  viewport JSON, -- { x, y, zoom }
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- nodes (C4 elements)
CREATE TABLE nodes (
  id TEXT PRIMARY KEY,
  diagram_id TEXT REFERENCES diagrams(id),
  parent_id TEXT REFERENCES nodes(id), -- for nesting
  type TEXT, -- 'person', 'system', 'container', 'component'
  name TEXT,
  description TEXT,
  technology TEXT,
  tags JSON,
  position JSON, -- { x, y }
  size JSON, -- { width, height }
  collapsed BOOLEAN DEFAULT FALSE,

  -- Sync columns
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  deleted_at DATETIME,  -- soft delete for sync
  version INTEGER DEFAULT 1,  -- conflict resolution
  synced_at DATETIME  -- last successful sync
);

-- connections
CREATE TABLE connections (
  id TEXT PRIMARY KEY,
  diagram_id TEXT REFERENCES diagrams(id),
  source_id TEXT REFERENCES nodes(id),
  target_id TEXT REFERENCES nodes(id),
  label TEXT,
  technology TEXT,
  points JSON, -- waypoints for routing

  -- Sync columns
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  deleted_at DATETIME,
  version INTEGER DEFAULT 1,
  synced_at DATETIME
);

-- Sync queue (desktop only)
CREATE TABLE sync_queue (
  id TEXT PRIMARY KEY,
  table_name TEXT,
  operation TEXT, -- 'insert', 'update', 'delete'
  data JSON,
  timestamp INTEGER,
  retry_count INTEGER DEFAULT 0
);

-- Sync metadata
CREATE TABLE sync_meta (
  key TEXT PRIMARY KEY,
  value TEXT
);
```

## Authentication

### Web
Standard Supabase Auth (OAuth, email/password, magic link).

### Desktop
OAuth via system browser with deep link callback:

```
┌──────────┐     ┌──────────┐     ┌──────────┐
│  Tauri   │────►│ Browser  │────►│ Supabase │
│   App    │     │  OAuth   │     │   Auth   │
└──────────┘     └──────────┘     └──────────┘
     │                                  │
     │◄─────── token callback ──────────┘
     │         (diagrams://auth/callback)
     ▼
┌──────────┐
│  Store   │
│  Token   │
│ (secure) │
└──────────┘
```

## Sync Strategy

### Three Modes

| Mode | Behavior |
|------|----------|
| **Online** | Direct Supabase read/write |
| **Offline** | SQLite only, queue changes |
| **Syncing** | Merge local ↔ cloud |

### Sync Flow

1. All changes save to local SQLite first
2. If online: sync immediately to Supabase
3. If offline: queue changes for later
4. On reconnect: process queue, pull remote changes
5. Conflict resolution: last write wins with version check

### Real-time Collaboration

Using Supabase Realtime for live updates when multiple users edit same project.

## Key Features Implementation

### Semantic Zoom (Drill in/out)

Hierarchical data model with zoom-based visibility:

```typescript
interface DiagramNode {
  id: string;
  type: 'system' | 'container' | 'component';
  parent_id?: string;  // Nesting
  collapsed: boolean;  // Show/hide children
}

// Zoom levels control visibility
function onZoomChange(zoomLevel: number) {
  if (zoomLevel < 0.5) {
    // Show systems only
  } else if (zoomLevel < 1.0) {
    // Show containers
  } else {
    // Show all
  }
}
```

### C4 Node Types

| Type | Level | Description |
|------|-------|-------------|
| Person | 0 | Users of the system |
| Software System | 1 | Top-level systems |
| Container | 2 | Applications, databases |
| Component | 3 | Internal modules |

## Development Workflow

```bash
# Web development
npm run dev

# Desktop development
npm run tauri dev

# Build web
npm run build

# Build desktop (all platforms)
npm run tauri build
```

## Platform Feature Matrix

| Feature | Web | Desktop |
|---------|-----|---------|
| Auth | Supabase Auth | Supabase Auth (deep link) |
| Primary DB | Supabase | SQLite |
| Sync | Real-time | Queue + periodic |
| Offline | No | Yes |
| File export | Download | Native file dialog |
| Storage | Supabase Storage | Local + sync |

## Future Considerations

- **CRDTs (Yjs)** for conflict-free real-time collaboration
- **WebRTC** for peer-to-peer sync
- **Git-like versioning** for diagram history
- **Plugin system** for custom node types
