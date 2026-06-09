# Detailed Project Architecture

## 1. SYSTEM ARCHITECTURE OVERVIEW

### 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                 CLIENTS                                          │
│                                                                                  │
│   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐     │
│   │   Browser   │    │   Mobile    │    │   Embed     │    │    API      │     │
│   │   (SPA)     │    │   (PWA)     │    │   (iframe)  │    │   Clients   │     │
│   └──────┬──────┘    └──────┬──────┘    └──────┬──────┘    └──────┬──────┘     │
│          │                  │                  │                  │             │
└──────────┼──────────────────┼──────────────────┼──────────────────┼─────────────┘
           │                  │                  │                  │
           └──────────────────┼──────────────────┼──────────────────┘
                              │                  │
                              ▼                  ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                                  CDN / EDGE                                      │
│                                                                                  │
│   ┌─────────────────────────────────────────────────────────────────────────┐   │
│   │                    Cloudflare / Vercel Edge                              │   │
│   │    Static Assets │ Edge Functions │ DDoS Protection │ SSL/TLS           │   │
│   └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              APPLICATION LAYER                                   │
│                                                                                  │
│   ┌─────────────────────────────────────────────────────────────────────────┐   │
│   │                        SvelteKit Application                             │   │
│   │                                                                          │   │
│   │   ┌───────────────┐   ┌───────────────┐   ┌───────────────┐            │   │
│   │   │    Pages      │   │  API Routes   │   │   Middleware  │            │   │
│   │   │   (SSR/SPA)   │   │   (REST)      │   │   (Auth/CORS) │            │   │
│   │   └───────────────┘   └───────────────┘   └───────────────┘            │   │
│   │                                                                          │   │
│   │   ┌───────────────────────────────────────────────────────────────────┐ │   │
│   │   │                     Service Layer                                  │ │   │
│   │   │                                                                    │ │   │
│   │   │   Auth │ Workspace │ Project │ Diagram │ Model │ Flow │ Version   │ │   │
│   │   │   AI │ Integration │ Governance │ Gamification │ Cost │ Compliance│ │   │
│   │   └───────────────────────────────────────────────────────────────────┘ │   │
│   │                                                                          │   │
│   │   ┌───────────────────────────────────────────────────────────────────┐ │   │
│   │   │                    Data Access Layer                               │ │   │
│   │   │              Prisma ORM │ Redis Client │ S3 Client                 │ │   │
│   │   └───────────────────────────────────────────────────────────────────┘ │   │
│   └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
           │                        │                        │
           ▼                        ▼                        ▼
┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐
│      PostgreSQL     │  │       Redis         │  │    Object Storage   │
│                     │  │                     │  │                     │
│  • Users            │  │  • Sessions         │  │  • Avatars          │
│  • Workspaces       │  │  • Cache            │  │  • Exports          │
│  • Projects         │  │  • Real-time state  │  │  • Backups          │
│  • Models           │  │  • Rate limiting    │  │  • Custom icons     │
│  • Diagrams         │  │  • Presence         │  │                     │
│  • Versions         │  │                     │  │                     │
└─────────────────────┘  └─────────────────────┘  └─────────────────────┘
           │
           ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                             EXTERNAL SERVICES                                    │
│                                                                                  │
│   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐     │
│   │   Email     │    │   OAuth     │    │   Payment   │    │  Analytics  │     │
│   │  (Resend)   │    │ (Google/GH) │    │  (Stripe)   │    │  (PostHog)  │     │
│   └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘     │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### 1.2 Real-time Architecture (Collaboration)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                            REAL-TIME LAYER                                       │
│                                                                                  │
│   ┌───────────────────────────────────────────────────────────────────────────┐ │
│   │                         PartyKit / Socket.io                               │ │
│   │                                                                            │ │
│   │   ┌───────────────┐   ┌───────────────┐   ┌───────────────┐              │ │
│   │   │    Presence   │   │   Document    │   │   Awareness   │              │ │
│   │   │   (Cursors)   │   │     Sync      │   │   (Selection) │              │ │
│   │   └───────────────┘   └───────────────┘   └───────────────┘              │ │
│   │                                                                            │ │
│   │   Room per diagram: "diagram:{diagramId}"                                 │ │
│   │   Events: cursor_move, selection_change, object_update, comment_add      │ │
│   └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                                  │
│   Client A ◄──────────────────────────────────────────────────────► Client B    │
│       │                         Room                                    │        │
│       │                          │                                      │        │
│       │    1. Local change       │                                      │        │
│       │ ─────────────────────►   │                                      │        │
│       │                          │    2. Broadcast                      │        │
│       │                          │ ──────────────────────────────────►  │        │
│       │                          │                                      │        │
│       │    3. Acknowledge        │                                      │        │
│       │ ◄─────────────────────   │                                      │        │
│                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. PROJECT STRUCTURE

### 2.1 Directory Structure

```
/
├── .env.example                    # Environment variables template
├── .env.local                      # Local environment (gitignored)
├── .gitignore
├── README.md
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── svelte.config.js
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── playwright.config.ts            # E2E test config
├── vitest.config.ts               # Unit test config
│
├── prisma/
│   ├── schema.prisma              # Database schema
│   ├── migrations/                # Database migrations
│   └── seed.ts                    # Seed data
│
├── static/
│   ├── favicon.ico
│   ├── robots.txt
│   ├── icons/                     # App icons (PWA)
│   │   ├── icon-192.png
│   │   └── icon-512.png
│   └── technologies/              # Technology icons
│       ├── react.svg
│       ├── nodejs.svg
│       └── ...
│
├── src/
│   ├── app.html                   # HTML template
│   ├── app.css                    # Global styles
│   ├── app.d.ts                   # App type declarations
│   ├── hooks.server.ts            # Server hooks (auth, etc.)
│   ├── hooks.client.ts            # Client hooks
│   │
│   ├── lib/                       # Library code ($lib alias)
│   │   ├── index.ts               # Library exports
│   │   │
│   │   ├── components/            # UI Components
│   │   │   ├── ui/               # Generic UI primitives
│   │   │   │   ├── Button.svelte
│   │   │   │   ├── Input.svelte
│   │   │   │   ├── Modal.svelte
│   │   │   │   ├── Dropdown.svelte
│   │   │   │   ├── Toast.svelte
│   │   │   │   ├── Tooltip.svelte
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── layout/           # Layout components
│   │   │   │   ├── AppShell.svelte
│   │   │   │   ├── TopBar.svelte
│   │   │   │   ├── SidePanel.svelte
│   │   │   │   ├── PropertiesPanel.svelte
│   │   │   │   ├── StatusBar.svelte
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── canvas/           # SvelteFlow components
│   │   │   │   ├── DiagramCanvas.svelte
│   │   │   │   ├── nodes/
│   │   │   │   │   ├── BaseNode.svelte
│   │   │   │   │   ├── ActorNode.svelte
│   │   │   │   │   ├── SystemNode.svelte
│   │   │   │   │   ├── ContainerNode.svelte
│   │   │   │   │   ├── ComponentNode.svelte
│   │   │   │   │   ├── GroupNode.svelte
│   │   │   │   │   ├── StoreNode.svelte
│   │   │   │   │   └── index.ts
│   │   │   │   ├── edges/
│   │   │   │   │   ├── ConnectionEdge.svelte
│   │   │   │   │   ├── AnimatedEdge.svelte
│   │   │   │   │   └── index.ts
│   │   │   │   ├── controls/
│   │   │   │   │   ├── Toolbar.svelte
│   │   │   │   │   ├── Minimap.svelte
│   │   │   │   │   ├── ZoomControls.svelte
│   │   │   │   │   └── index.ts
│   │   │   │   └── overlays/
│   │   │   │       ├── FlowOverlay.svelte
│   │   │   │       ├── PresenceCursor.svelte
│   │   │   │       └── index.ts
│   │   │   │
│   │   │   ├── widgets/          # Feature widgets
│   │   │   │   ├── objects/
│   │   │   │   │   ├── ObjectCard.svelte
│   │   │   │   │   ├── ObjectTree.svelte
│   │   │   │   │   ├── ObjectPicker.svelte
│   │   │   │   │   ├── PropertiesForm.svelte
│   │   │   │   │   └── index.ts
│   │   │   │   ├── flows/
│   │   │   │   │   ├── FlowList.svelte
│   │   │   │   │   ├── FlowEditor.svelte
│   │   │   │   │   ├── FlowPlayer.svelte
│   │   │   │   │   ├── FlowTimeline.svelte
│   │   │   │   │   └── index.ts
│   │   │   │   ├── tags/
│   │   │   │   │   ├── TagManager.svelte
│   │   │   │   │   ├── TagPicker.svelte
│   │   │   │   │   ├── TagFilter.svelte
│   │   │   │   │   └── index.ts
│   │   │   │   ├── versions/
│   │   │   │   │   ├── VersionTimeline.svelte
│   │   │   │   │   ├── VersionCompare.svelte
│   │   │   │   │   ├── DraftManager.svelte
│   │   │   │   │   └── index.ts
│   │   │   │   ├── comments/
│   │   │   │   │   ├── CommentThread.svelte
│   │   │   │   │   ├── CommentEditor.svelte
│   │   │   │   │   └── index.ts
│   │   │   │   ├── share/
│   │   │   │   │   ├── ShareDialog.svelte
│   │   │   │   │   ├── EmbedCode.svelte
│   │   │   │   │   └── index.ts
│   │   │   │   └── export/
│   │   │   │       ├── ExportDialog.svelte
│   │   │   │       ├── ImportDialog.svelte
│   │   │   │       └── index.ts
│   │   │   │
│   │   │   └── navigation/       # Navigation components
│   │   │       ├── Breadcrumb.svelte
│   │   │       ├── CommandPalette.svelte
│   │   │       ├── TreeView.svelte
│   │   │       └── index.ts
│   │   │
│   │   ├── stores/               # Svelte stores
│   │   │   ├── auth.svelte.ts    # Authentication state
│   │   │   ├── workspace.svelte.ts
│   │   │   ├── project.svelte.ts
│   │   │   ├── diagram.svelte.ts # Nodes, edges, viewport
│   │   │   ├── selection.svelte.ts
│   │   │   ├── flow.svelte.ts
│   │   │   ├── navigation.svelte.ts
│   │   │   ├── ui.svelte.ts      # Panels, modals, toasts
│   │   │   ├── presence.svelte.ts # Real-time presence
│   │   │   ├── history.svelte.ts  # Undo/redo
│   │   │   └── index.ts
│   │   │
│   │   ├── services/             # Client-side API services
│   │   │   ├── api.ts            # Base API client (fetch wrapper)
│   │   │   ├── auth.service.ts
│   │   │   ├── workspace.service.ts
│   │   │   ├── project.service.ts
│   │   │   ├── diagram.service.ts
│   │   │   ├── model.service.ts
│   │   │   ├── flow.service.ts
│   │   │   ├── version.service.ts
│   │   │   ├── comment.service.ts
│   │   │   ├── share.service.ts
│   │   │   ├── export.service.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── types/                # TypeScript types
│   │   │   ├── index.ts
│   │   │   ├── auth.ts
│   │   │   ├── workspace.ts
│   │   │   ├── project.ts
│   │   │   ├── model.ts          # C4 model types
│   │   │   ├── diagram.ts
│   │   │   ├── flow.ts
│   │   │   ├── tag.ts
│   │   │   ├── version.ts
│   │   │   ├── comment.ts
│   │   │   └── api.ts
│   │   │
│   │   ├── utils/                # Utility functions
│   │   │   ├── cn.ts             # classnames utility
│   │   │   ├── date.ts           # Date formatting
│   │   │   ├── debounce.ts
│   │   │   ├── export.ts         # Export helpers
│   │   │   ├── import.ts         # Import parsers
│   │   │   ├── validation.ts     # Form validation
│   │   │   ├── keyboard.ts       # Shortcut handling
│   │   │   ├── canvas.ts         # Canvas utilities
│   │   │   ├── url.ts            # URL state helpers
│   │   │   └── index.ts
│   │   │
│   │   ├── constants/            # Constants and config
│   │   │   ├── colors.ts         # Color palettes
│   │   │   ├── shortcuts.ts      # Default shortcuts
│   │   │   ├── node-types.ts     # C4 object types
│   │   │   ├── technologies.ts   # Tech catalog data
│   │   │   └── index.ts
│   │   │
│   │   └── server/               # Server-side code
│   │       ├── db/
│   │       │   ├── client.ts     # Prisma client singleton
│   │       │   └── index.ts
│   │       │
│       ├── services/         # Business logic
│       │   ├── auth.ts
│       │   ├── workspace.ts
│       │   ├── project.ts
│       │   ├── diagram.ts
│       │   ├── model.ts
│       │   ├── flow.ts
│       │   ├── version.ts
│       │   ├── comment.ts
│       │   ├── share.ts
│       │   ├── export.ts
│       │   ├── ai.ts             # AI & Intelligence
│       │   ├── integration.ts    # External tools (Cloud, Monitoring)
│       │   ├── governance.ts     # Policy & Rules
│       │   ├── gamification.ts   # Quests & badges
│       │   ├── cost.ts           # Cloud pricing
│       │   ├── compliance.ts     # Regulatory checks
│       │   ├── analytics-advanced.ts # Advanced metrics
│       │   └── index.ts
│       │
│   │       ├── middleware/       # Server middleware
│   │       │   ├── auth.ts       # Auth verification
│   │       │   ├── rate-limit.ts
│   │       │   └── error.ts
│   │       │
│   │       └── utils/            # Server utilities
│   │           ├── jwt.ts
│   │           ├── email.ts      # Email sending
│   │           ├── storage.ts    # S3/R2 client
│   │           └── index.ts
│   │
│   └── routes/                   # SvelteKit routes
│       ├── +layout.svelte        # Root layout
│       ├── +layout.server.ts     # Root server layout
│       ├── +page.svelte          # Landing page
│       ├── +error.svelte         # Error page
│       │
│       ├── (auth)/               # Auth route group
│       │   ├── +layout.svelte    # Auth layout (centered card)
│       │   ├── login/
│       │   │   ├── +page.svelte
│       │   │   └── +page.server.ts
│       │   ├── register/
│       │   │   ├── +page.svelte
│       │   │   └── +page.server.ts
│       │   ├── reset-password/
│       │   │   ├── +page.svelte
│       │   │   ├── +page.server.ts
│       │   │   └── [token]/
│       │   │       ├── +page.svelte
│       │   │       └── +page.server.ts
│       │   └── verify-email/
│       │       └── [token]/
│       │           ├── +page.svelte
│       │           └── +page.server.ts
│       │
│       ├── (app)/                # Authenticated routes
│       │   ├── +layout.svelte    # App shell layout
│       │   ├── +layout.server.ts # Auth guard
│       │   │
│       │   ├── dashboard/
│       │   │   ├── +page.svelte
│       │   │   ├── +page.server.ts
│       │   │   ├── projects/
│       │   │   │   ├── +page.svelte
│       │   │   │   └── +page.server.ts
│       │   │   ├── templates/
│       │   │   │   └── +page.svelte
│       │   │   ├── activity/
│       │   │   │   └── +page.svelte
│       │   │   └── notifications/
│       │   │       └── +page.svelte
│       │   │
│       │   ├── project/
│       │   │   └── [projectId]/
│       │   │       ├── +layout.svelte
│       │   │       ├── +layout.server.ts
│       │   │       ├── +page.svelte          # Overview
│       │   │       ├── diagram/
│       │   │       │   └── [diagramId]/
│       │   │       │       ├── +page.svelte  # ⭐ Main editor
│       │   │       │       └── +page.server.ts
│       │   │       ├── model/
│       │   │       │   └── +page.svelte
│       │   │       ├── flows/
│       │   │       │   └── +page.svelte
│       │   │       ├── tags/
│       │   │       │   └── +page.svelte
│       │   │       ├── versions/
│       │   │       │   └── +page.svelte
│       │   │       ├── settings/
│       │   │       │   └── +page.svelte
│       │   │       ├── sharing/
│       │   │       │   └── +page.svelte
│       │   │       └── export/
│       │   │           └── +page.svelte
│       │   │
│       │   ├── workspace/
│       │   │   └── [workspaceId]/
│       │   │       ├── settings/
│       │   │       │   └── +page.svelte
│       │   │       ├── members/
│       │   │       │   └── +page.svelte
│       │   │       ├── teams/
│       │   │       │   └── +page.svelte
│       │   │       └── billing/
│       │   │           └── +page.svelte
│       │   │
│       │   └── profile/
│       │       ├── +page.svelte
│       │       ├── security/
│       │       │   └── +page.svelte
│       │       └── preferences/
│       │           └── +page.svelte
│       │
│       ├── share/
│       │   └── [linkId]/
│       │       ├── +page.svelte
│       │       └── +page.server.ts
│       │
│       └── api/                  # API routes
│           ├── auth/
│           │   ├── login/
│           │   │   └── +server.ts
│           │   ├── register/
│           │   │   └── +server.ts
│           │   ├── logout/
│           │   │   └── +server.ts
│           │   └── oauth/
│           │       └── [provider]/
│           │           └── +server.ts
│           │
│           ├── workspaces/
│           │   ├── +server.ts
│           │   └── [id]/
│           │       ├── +server.ts
│           │       └── members/
│           │           └── +server.ts
│           │
│           ├── projects/
│           │   ├── +server.ts
│           │   └── [id]/
│           │       ├── +server.ts
│           │       ├── diagrams/
│           │       │   └── +server.ts
│           │       ├── model/
│           │       │   └── +server.ts
│           │       ├── flows/
│           │       │   └── +server.ts
│           │       ├── versions/
│           │       │   └── +server.ts
│           │       ├── comments/
│           │       │   └── +server.ts
│           │       └── export/
│           │           └── +server.ts
│           │
│           └── webhooks/
│               └── +server.ts
│
├── tests/
│   ├── unit/                     # Unit tests
│   │   ├── stores/
│   │   ├── utils/
│   │   └── services/
│   ├── integration/              # Integration tests
│   │   └── api/
│   └── e2e/                      # End-to-end tests
│       ├── auth.spec.ts
│       ├── diagram.spec.ts
│       └── flow.spec.ts
│
└── docs/                         # Documentation
    ├── PRODUCT_SPEC.md
    ├── 01-FEATURES-DETAILED.md
    ├── 02-USER-STORIES-DETAILED.md
    ├── 03-UI-COMPONENTS-DETAILED.md
    ├── 04-SCREENS-DETAILED.md
    ├── 05-NAVIGATION-DETAILED.md
    └── 06-ARCHITECTURE-DETAILED.md
```

---

## 3. DATA LAYER

### 3.1 Database Schema (Prisma)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============ AUTHENTICATION ============

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  passwordHash  String?
  name          String?
  avatarUrl     String?
  emailVerified DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  accounts         Account[]
  sessions         Session[]
  memberships      WorkspaceMember[]
  teamMembers      TeamMember[]
  comments         Comment[]
  activities       Activity[]
  createdVersions  Version[]
  notifications    Notification[]
}

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refreshToken      String?
  accessToken       String?
  expiresAt         Int?
  tokenType         String?
  scope             String?
  idToken           String?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  userAgent    String?
  ipAddress    String?
  createdAt    DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime
  type       String   // 'email' | 'password_reset'

  @@unique([identifier, token])
}

// ============ WORKSPACE & TEAMS ============

model Workspace {
  id          String    @id @default(cuid())
  name        String
  slug        String    @unique
  description String?
  logoUrl     String?
  plan        String    @default("free")
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  members  WorkspaceMember[]
  teams    Team[]
  projects Project[]
}

model WorkspaceMember {
  id          String   @id @default(cuid())
  workspaceId String
  userId      String
  role        Role     @default(EDITOR)
  joinedAt    DateTime @default(now())

  workspace Workspace @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([workspaceId, userId])
  @@index([workspaceId])
  @@index([userId])
}

model Team {
  id          String   @id @default(cuid())
  workspaceId String
  name        String
  description String?
  color       String?
  createdAt   DateTime @default(now())

  workspace    Workspace     @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  members      TeamMember[]
  ownedObjects ModelObject[] @relation("ObjectOwner")

  @@unique([workspaceId, name])
}

model TeamMember {
  id       String   @id @default(cuid())
  teamId   String
  userId   String
  joinedAt DateTime @default(now())

  team Team @relation(fields: [teamId], references: [id], onDelete: Cascade)
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([teamId, userId])
}

model WorkspaceInvite {
  id          String   @id @default(cuid())
  workspaceId String
  email       String
  role        Role     @default(EDITOR)
  token       String   @unique @default(cuid())
  expiresAt   DateTime
  createdAt   DateTime @default(now())

  @@index([workspaceId])
  @@index([email])
}

enum Role {
  OWNER
  ADMIN
  EDITOR
  VIEWER
}

// ============ PROJECTS ============

model Project {
  id           String    @id @default(cuid())
  workspaceId  String
  name         String
  description  String?
  thumbnailUrl String?
  createdAt    DateTime  @default(now())
  updatedAt    DateTime  @updatedAt
  archivedAt   DateTime?

  workspace   Workspace     @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  domains     Domain[]
  objects     ModelObject[]
  connections Connection[]
  diagrams    Diagram[]
  flows       Flow[]
  tagGroups   TagGroup[]
  versions    Version[]
  drafts      Draft[]
  shareLinks  ShareLink[]
  comments    Comment[]
  activities  Activity[]

  @@unique([workspaceId, name])
  @@index([workspaceId])
}

// ============ C4 MODEL ============

model Domain {
  id          String   @id @default(cuid())
  projectId   String
  parentId    String?
  name        String
  description String?
  color       String?
  order       Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  project  Project       @relation(fields: [projectId], references: [id], onDelete: Cascade)
  parent   Domain?       @relation("DomainHierarchy", fields: [parentId], references: [id])
  children Domain[]      @relation("DomainHierarchy")
  objects  ModelObject[]

  @@unique([projectId, parentId, name])
  @@index([projectId])
}

model ModelObject {
  id                  String       @id @default(cuid())
  projectId           String
  domainId            String?
  parentId            String?
  type                ObjectType
  subtype             String?      // e.g., 'web_app', 'api', 'database'
  name                String
  displayDescription  String?
  detailedDescription String?      @db.Text
  iconUrl             String?
  status              ObjectStatus @default(LIVE)
  isExternal          Boolean      @default(false)
  ownerTeamId         String?
  metadata            Json?
  createdAt           DateTime     @default(now())
  updatedAt           DateTime     @updatedAt

  project   Project       @relation(fields: [projectId], references: [id], onDelete: Cascade)
  domain    Domain?       @relation(fields: [domainId], references: [id])
  parent    ModelObject?  @relation("ObjectHierarchy", fields: [parentId], references: [id])
  children  ModelObject[] @relation("ObjectHierarchy")
  ownerTeam Team?         @relation("ObjectOwner", fields: [ownerTeamId], references: [id])

  technologies ObjectTechnology[]
  tags         ObjectTag[]
  links        ObjectLink[]

  outgoingConnections Connection[]  @relation("ConnectionSource")
  incomingConnections Connection[]  @relation("ConnectionTarget")
  diagramNodes        DiagramNode[]
  flowSteps           FlowStep[]    @relation("FlowStepSource")
  comments            Comment[]

  @@unique([projectId, parentId, name])
  @@index([projectId])
  @@index([parentId])
  @@index([domainId])
  @@index([type])
  @@index([status])
}

enum ObjectType {
  ACTOR
  SYSTEM
  CONTAINER
  COMPONENT
  GROUP
  STORE
}

enum ObjectStatus {
  LIVE
  FUTURE
  DEPRECATED
  REMOVED
}

model ObjectTechnology {
  id           String @id @default(cuid())
  objectId     String
  technologyId String

  object     ModelObject @relation(fields: [objectId], references: [id], onDelete: Cascade)
  technology Technology  @relation(fields: [technologyId], references: [id])

  @@unique([objectId, technologyId])
}

model ObjectTag {
  id       String @id @default(cuid())
  objectId String
  tagId    String

  object ModelObject @relation(fields: [objectId], references: [id], onDelete: Cascade)
  tag    Tag         @relation(fields: [tagId], references: [id], onDelete: Cascade)

  @@unique([objectId, tagId])
}

model ObjectLink {
  id       String   @id @default(cuid())
  objectId String
  label    String
  url      String
  type     LinkType @default(OTHER)

  object ModelObject @relation(fields: [objectId], references: [id], onDelete: Cascade)
}

enum LinkType {
  DOCUMENTATION
  REPOSITORY
  API_SPEC
  MONITORING
  RUNBOOK
  OTHER
}

// ============ CONNECTIONS ============

model Connection {
  id          String    @id @default(cuid())
  projectId   String
  sourceId    String
  targetId    String
  label       String?
  description String?
  direction   Direction @default(OUTGOING)
  lineStyle   LineStyle @default(SOLID)
  technology  String?
  viaObjectId String?
  metadata    Json?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  project Project     @relation(fields: [projectId], references: [id], onDelete: Cascade)
  source  ModelObject @relation("ConnectionSource", fields: [sourceId], references: [id], onDelete: Cascade)
  target  ModelObject @relation("ConnectionTarget", fields: [targetId], references: [id], onDelete: Cascade)

  diagramEdges DiagramEdge[]
  flowSteps    FlowStep[]    @relation("FlowStepConnection")

  @@unique([projectId, sourceId, targetId])
  @@index([projectId])
  @@index([sourceId])
  @@index([targetId])
}

enum Direction {
  OUTGOING
  BIDIRECTIONAL
  NONE
}

enum LineStyle {
  SOLID
  DASHED
  DOTTED
}

// ============ DIAGRAMS ============

model Diagram {
  id             String       @id @default(cuid())
  projectId      String
  parentObjectId String?
  name           String
  description    String?
  level          DiagramLevel
  viewport       Json?        // {x, y, zoom}
  settings       Json?        // grid, snap, etc.
  createdAt      DateTime     @default(now())
  updatedAt      DateTime     @updatedAt

  project      Project       @relation(fields: [projectId], references: [id], onDelete: Cascade)
  nodes        DiagramNode[]
  edges        DiagramEdge[]
  flows        Flow[]

  @@index([projectId])
  @@index([parentObjectId])
}

enum DiagramLevel {
  CONTEXT
  CONTAINER
  COMPONENT
  CODE
  DEPLOYMENT
  DYNAMIC
  CUSTOM
}

model DiagramNode {
  id        String  @id @default(cuid())
  diagramId String
  objectId  String
  x         Float
  y         Float
  width     Float?
  height    Float?
  collapsed Boolean @default(false)
  style     Json?

  diagram Diagram     @relation(fields: [diagramId], references: [id], onDelete: Cascade)
  object  ModelObject @relation(fields: [objectId], references: [id], onDelete: Cascade)

  @@unique([diagramId, objectId])
  @@index([diagramId])
}

model DiagramEdge {
  id           String @id @default(cuid())
  diagramId    String
  connectionId String
  waypoints    Json?  // [{x, y}]
  style        Json?

  diagram    Diagram    @relation(fields: [diagramId], references: [id], onDelete: Cascade)
  connection Connection @relation(fields: [connectionId], references: [id], onDelete: Cascade)

  @@unique([diagramId, connectionId])
  @@index([diagramId])
}

// ============ FLOWS ============

model Flow {
  id          String   @id @default(cuid())
  projectId   String
  diagramId   String?
  name        String
  description String?
  category    String?
  order       Int      @default(0)
  settings    Json?    // playback settings
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  project Project    @relation(fields: [projectId], references: [id], onDelete: Cascade)
  diagram Diagram?   @relation(fields: [diagramId], references: [id])
  steps   FlowStep[]

  @@index([projectId])
  @@index([diagramId])
}

model FlowStep {
  id           String       @id @default(cuid())
  flowId       String
  parentStepId String?
  type         FlowStepType
  order        Int
  label        String?
  description  String?

  sourceObjectId String?
  targetObjectId String?
  connectionId   String?
  pathName       String?
  metadata       Json?

  flow         Flow        @relation(fields: [flowId], references: [id], onDelete: Cascade)
  parentStep   FlowStep?   @relation("StepHierarchy", fields: [parentStepId], references: [id])
  childSteps   FlowStep[]  @relation("StepHierarchy")
  sourceObject ModelObject? @relation("FlowStepSource", fields: [sourceObjectId], references: [id])
  connection   Connection?  @relation("FlowStepConnection", fields: [connectionId], references: [id])

  @@index([flowId])
  @@index([parentStepId])
}

enum FlowStepType {
  INTRODUCTION
  MESSAGE
  PROCESS
  ALTERNATE_PATH
  PARALLEL_PATH
  SUBFLOW
  INFORMATION
  CONCLUSION
}

// ============ TAGS ============

model TagGroup {
  id            String   @id @default(cuid())
  projectId     String
  name          String
  description   String?
  allowMultiple Boolean  @default(true)
  required      Boolean  @default(false)
  order         Int      @default(0)
  createdAt     DateTime @default(now())

  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  tags    Tag[]

  @@unique([projectId, name])
  @@index([projectId])
}

model Tag {
  id          String @id @default(cuid())
  groupId     String
  name        String
  description String?
  color       String
  icon        String?
  order       Int    @default(0)

  group   TagGroup    @relation(fields: [groupId], references: [id], onDelete: Cascade)
  objects ObjectTag[]

  @@unique([groupId, name])
}

// ============ TECHNOLOGIES ============

model Technology {
  id          String  @id @default(cuid())
  name        String  @unique
  category    String
  subcategory String?
  description String?
  iconUrl     String?
  websiteUrl  String?
  docUrl      String?
  isOpenSource Boolean @default(false)
  isCustom    Boolean @default(false)
  projectId   String? // null for global

  objects ObjectTechnology[]

  @@index([category])
  @@index([projectId])
}

// ============ VERSIONS ============

model Version {
  id          String   @id @default(cuid())
  projectId   String
  name        String
  description String?
  snapshot    Json     @db.JsonB // Full model snapshot
  createdById String
  createdAt   DateTime @default(now())

  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  createdBy User    @relation(fields: [createdById], references: [id])

  @@index([projectId])
}

model Draft {
  id            String   @id @default(cuid())
  projectId     String
  name          String
  description   String?
  baseVersionId String?
  changes       Json     @db.JsonB // Delta from base
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)

  @@index([projectId])
}

// ============ SHARING ============

model ShareLink {
  id          String    @id @default(cuid())
  projectId   String
  diagramId   String?
  flowId      String?
  token       String    @unique @default(cuid())
  password    String?   // hashed
  expiresAt   DateTime?
  viewState   Json?     // viewport, selection, etc.
  accessCount Int       @default(0)
  lastAccessed DateTime?
  createdAt   DateTime  @default(now())

  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)

  @@index([token])
  @@index([projectId])
}

// ============ COMMENTS ============

model Comment {
  id        String      @id @default(cuid())
  projectId String
  objectId  String?
  diagramId String?
  parentId  String?
  authorId  String
  type      CommentType @default(COMMENT)
  content   String      @db.Text
  resolved  Boolean     @default(false)
  resolvedAt DateTime?
  resolvedBy String?
  createdAt DateTime    @default(now())
  updatedAt DateTime    @updatedAt

  project Project      @relation(fields: [projectId], references: [id], onDelete: Cascade)
  object  ModelObject? @relation(fields: [objectId], references: [id], onDelete: Cascade)
  author  User         @relation(fields: [authorId], references: [id])
  parent  Comment?     @relation("CommentThread", fields: [parentId], references: [id])
  replies Comment[]    @relation("CommentThread")

  @@index([projectId])
  @@index([objectId])
  @@index([authorId])
}

enum CommentType {
  COMMENT
  QUESTION
  ISSUE
  IDEA
}

// ============ ACTIVITY & NOTIFICATIONS ============

model Activity {
  id         String       @id @default(cuid())
  projectId  String
  userId     String
  type       ActivityType
  entityType String
  entityId   String
  metadata   Json?
  createdAt  DateTime     @default(now())

  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  user    User    @relation(fields: [userId], references: [id])

  @@index([projectId])
  @@index([userId])
  @@index([createdAt])
}

enum ActivityType {
  CREATED
  UPDATED
  DELETED
  COMMENTED
  SHARED
  VERSIONED
  MERGED
}

model Notification {
  id        String   @id @default(cuid())
  userId    String
  type      String
  title     String
  message   String?
  link      String?
  read      Boolean  @default(false)
  readAt    DateTime?
  createdAt DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@index([read])
  @@index([createdAt])
}
```

---

## 4. API LAYER

### 4.1 API Route Structure

```
/api
├── /auth
│   ├── POST /login
│   ├── POST /register
│   ├── POST /logout
│   ├── POST /forgot-password
│   ├── POST /reset-password
│   ├── GET  /verify-email/:token
│   └── GET  /oauth/:provider/callback
│
├── /workspaces
│   ├── GET    /                     # List user's workspaces
│   ├── POST   /                     # Create workspace
│   ├── GET    /:id                  # Get workspace
│   ├── PATCH  /:id                  # Update workspace
│   ├── DELETE /:id                  # Delete workspace
│   │
│   ├── /members
│   │   ├── GET    /                 # List members
│   │   ├── POST   /invite           # Send invite
│   │   ├── PATCH  /:userId          # Update role
│   │   └── DELETE /:userId          # Remove member
│   │
│   └── /teams
│       ├── GET    /                 # List teams
│       ├── POST   /                 # Create team
│       ├── PATCH  /:id              # Update team
│       └── DELETE /:id              # Delete team
│
├── /projects
│   ├── GET    /                     # List projects
│   ├── POST   /                     # Create project
│   ├── GET    /:id                  # Get project
│   ├── PATCH  /:id                  # Update project
│   ├── DELETE /:id                  # Delete project
│   │
│   ├── /model
│   │   ├── GET    /objects          # List objects
│   │   ├── POST   /objects          # Create object
│   │   ├── GET    /objects/:id      # Get object
│   │   ├── PATCH  /objects/:id      # Update object
│   │   ├── DELETE /objects/:id      # Delete object
│   │   │
│   │   ├── GET    /connections      # List connections
│   │   ├── POST   /connections      # Create connection
│   │   ├── PATCH  /connections/:id  # Update connection
│   │   └── DELETE /connections/:id  # Delete connection
│   │
│   ├── /diagrams
│   │   ├── GET    /                 # List diagrams
│   │   ├── POST   /                 # Create diagram
│   │   ├── GET    /:id              # Get diagram with nodes/edges
│   │   ├── PATCH  /:id              # Update diagram
│   │   ├── DELETE /:id              # Delete diagram
│   │   │
│   │   ├── PATCH  /:id/nodes        # Batch update nodes
│   │   └── PATCH  /:id/edges        # Batch update edges
│   │
│   ├── /flows
│   │   ├── GET    /                 # List flows
│   │   ├── POST   /                 # Create flow
│   │   ├── GET    /:id              # Get flow with steps
│   │   ├── PATCH  /:id              # Update flow
│   │   ├── DELETE /:id              # Delete flow
│   │   │
│   │   ├── POST   /:id/steps        # Add step
│   │   ├── PATCH  /:id/steps/:stepId # Update step
│   │   └── DELETE /:id/steps/:stepId # Delete step
│   │
│   ├── /tags
│   │   ├── GET    /groups           # List tag groups
│   │   ├── POST   /groups           # Create group
│   │   ├── PATCH  /groups/:id       # Update group
│   │   ├── DELETE /groups/:id       # Delete group
│   │   │
│   │   ├── POST   /tags             # Create tag
│   │   ├── PATCH  /tags/:id         # Update tag
│   │   └── DELETE /tags/:id         # Delete tag
│   │
│   ├── /versions
│   │   ├── GET    /                 # List versions
│   │   ├── POST   /                 # Create version
│   │   ├── GET    /:id              # Get version
│   │   ├── POST   /:id/restore      # Restore version
│   │   │
│   │   ├── GET    /drafts           # List drafts
│   │   ├── POST   /drafts           # Create draft
│   │   ├── POST   /drafts/:id/merge # Merge draft
│   │   └── DELETE /drafts/:id       # Discard draft
│   │
│   ├── /comments
│   │   ├── GET    /                 # List comments
│   │   ├── POST   /                 # Create comment
│   │   ├── PATCH  /:id              # Update comment
│   │   ├── DELETE /:id              # Delete comment
│   │   └── POST   /:id/resolve      # Resolve comment
│   │
│   ├── /share
│   │   ├── GET    /links            # List share links
│   │   ├── POST   /links            # Create share link
│   │   └── DELETE /links/:id        # Revoke share link
│   │
│   └── /export
│       ├── GET    /json             # Export as JSON
│       ├── GET    /csv              # Export as CSV
│       ├── GET    /png              # Export as PNG
│       ├── GET    /svg              # Export as SVG
│       └── GET    /pdf              # Export as PDF
│
├── /share/:token                    # Public share endpoint
│   └── GET /                        # Get shared content
│
├── /technologies
│   ├── GET /                        # List technologies
│   └── GET /search                  # Search technologies
│
└── /user
    ├── GET    /                     # Get current user
    ├── PATCH  /                     # Update profile
    ├── PATCH  /password             # Change password
    └── DELETE /                     # Delete account
```

### 4.2 API Response Format

```typescript
// Success response
interface ApiResponse<T> {
  success: true;
  data: T;
  meta?: {
    page?: number;
    pageSize?: number;
    total?: number;
    hasMore?: boolean;
  };
}

// Error response
interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}

// Example success
{
  "success": true,
  "data": {
    "id": "proj_123",
    "name": "E-Commerce Platform",
    "description": "Main shopping system"
  }
}

// Example error
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": {
      "name": ["Name is required", "Name must be at least 3 characters"]
    }
  }
}
```

---

## 5. TECHNOLOGY STACK

### 5.1 Frontend Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Svelte** | 5.x | UI framework |
| **SvelteKit** | 2.x | Full-stack framework |
| **SvelteFlow** | 1.x | Node-based diagrams |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 4.x | Styling |
| **Bits UI** | - | Headless components |
| **Lucide Svelte** | - | Icons |

### 5.2 Backend Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **SvelteKit** | 2.x | API routes, SSR |
| **Prisma** | 5.x | ORM |
| **PostgreSQL** | 15+ | Primary database |
| **Redis** | 7+ | Cache, sessions, real-time |
| **Lucia Auth** | 3.x | Authentication |

### 5.3 Infrastructure

| Service | Provider Options | Purpose |
|---------|------------------|---------|
| **Hosting** | Vercel, Railway, Fly.io | App deployment |
| **Database** | Supabase, Railway, Neon | PostgreSQL |
| **Cache** | Upstash, Railway | Redis |
| **Storage** | Cloudflare R2, AWS S3 | File storage |
| **Email** | Resend, SendGrid | Transactional email |
| **Real-time** | PartyKit, Ably | WebSocket |

### 5.4 Development Tools

| Tool | Purpose |
|------|---------|
| **pnpm** | Package manager |
| **Vitest** | Unit testing |
| **Playwright** | E2E testing |
| **ESLint** | Linting |
| **Prettier** | Formatting |
| **Husky** | Git hooks |

---

## 6. DEPLOYMENT

### 6.1 Environment Variables

```bash
# .env.example

# App
PUBLIC_APP_NAME="ArchDiagram"
PUBLIC_APP_URL="http://localhost:5173"

# Database
DATABASE_URL="postgresql://user:pass@localhost:5432/archdiagram"

# Redis
REDIS_URL="redis://localhost:6379"

# Auth
AUTH_SECRET="your-secret-key"
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""

# Storage
S3_BUCKET=""
S3_REGION=""
S3_ACCESS_KEY=""
S3_SECRET_KEY=""

# Email
RESEND_API_KEY=""

# Real-time
PARTYKIT_HOST=""

# Analytics (optional)
POSTHOG_API_KEY=""
```

### 6.2 Deployment Options

#### Option A: Vercel (Recommended)
```yaml
# vercel.json
{
  "buildCommand": "pnpm build",
  "outputDirectory": ".svelte-kit/output",
  "framework": "sveltekit"
}
```

#### Option B: Railway
```yaml
# railway.toml
[build]
builder = "nixpacks"
buildCommand = "pnpm build"

[deploy]
startCommand = "node build"
healthcheckPath = "/api/health"
```

#### Option C: Docker
```dockerfile
# Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY . .
RUN pnpm build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/build ./build
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["node", "build"]
```

---

## 7. IMPLEMENTATION ROADMAP

### Phase 1: Foundation (Weeks 1-4)
- [ ] Project setup (SvelteKit, Tailwind, Prisma)
- [ ] Database schema and migrations
- [ ] Authentication (email, OAuth)
- [ ] Basic workspace CRUD
- [ ] Basic project CRUD
- [ ] Basic UI components

### Phase 2: Core Diagramming (Weeks 5-8)
- [ ] SvelteFlow integration
- [ ] C4 node components
- [ ] Connection handling
- [ ] Canvas controls (pan, zoom, minimap)
- [ ] Properties panel
- [ ] Basic object CRUD

### Phase 3: Navigation & Views (Weeks 9-12)
- [ ] Multi-level drill-down
- [ ] Breadcrumb navigation
- [ ] Side panel (diagrams, model, tags)
- [ ] Search functionality
- [ ] URL state management

### Phase 4: Flows & Tags (Weeks 13-16)
- [ ] Flow creation and editing
- [ ] Flow playback
- [ ] Tag management
- [ ] Tag filtering
- [ ] Technology catalog

### Phase 5: Collaboration (Weeks 17-20)
- [ ] Share links
- [ ] Real-time presence
- [ ] Real-time sync
- [ ] Comments

### Phase 6: Version Control (Weeks 21-24)
- [ ] Version creation
- [ ] Version history
- [ ] Version restore
- [ ] Drafts/branches
- [ ] Merge workflow

### Phase 7: Export & Polish (Weeks 25-28)
- [ ] PNG/SVG export
- [ ] PDF export
- [ ] JSON import/export
- [ ] Performance optimization
- [ ] Accessibility
- [ ] Mobile responsiveness

### Phase 8: Launch (Weeks 29-32)
- [ ] Beta testing
- [ ] Bug fixes
- [ ] Documentation
- [ ] Marketing site
- [ ] Launch!

---

*Document Version: 1.0*
*Last Updated: 2024*
