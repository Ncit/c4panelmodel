# Detailed Navigation System

## 1. NAVIGATION ARCHITECTURE

### 1.1 Application Shell Structure

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              TOP BAR (56px)                                  │
│  ┌────────┬──────────────────────┬───────────────────┬───────────────────┐  │
│  │  Logo  │  Context Switchers   │  Global Search    │  User Actions     │  │
│  │        │  (Workspace/Project) │  & Breadcrumb     │  (Notif/Profile)  │  │
│  └────────┴──────────────────────┴───────────────────┴───────────────────┘  │
├─────────────────────────────────────────────────────────────────────────────┤
│           │                                                    │            │
│   SIDE    │                                                    │   RIGHT    │
│   PANEL   │                    MAIN CONTENT                    │   PANEL    │
│  (280px)  │                     (flexible)                     │  (320px)   │
│           │                                                    │            │
│  ┌──────┐ │  ┌──────────────────────────────────────────────┐ │  ┌──────┐  │
│  │ Tabs │ │  │                                              │ │  │Props │  │
│  ├──────┤ │  │                                              │ │  ├──────┤  │
│  │      │ │  │              Canvas / Page                   │ │  │      │  │
│  │ Tree │ │  │                                              │ │  │      │  │
│  │  /   │ │  │                                              │ │  │      │  │
│  │ List │ │  │                                              │ │  │      │  │
│  │      │ │  │                                              │ │  │      │  │
│  │      │ │  └──────────────────────────────────────────────┘ │  │      │  │
│  └──────┘ │                                                    │  └──────┘  │
│           │                                                    │            │
├───────────┴────────────────────────────────────────────────────┴────────────┤
│                            STATUS BAR (28px)                                 │
│  ┌──────────────────┬──────────────────┬───────────────────┬─────────────┐  │
│  │  Sync Status     │  Selection Info  │  Zoom Controls    │  Help       │  │
│  └──────────────────┴──────────────────┴───────────────────┴─────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 1.2 Layout Modes

#### Editor Mode (Diagram Editing)
- Full canvas with toolbars
- Collapsible side panels
- Status bar visible
- Keyboard shortcuts active

#### Presentation Mode (Flow Playback)
- Minimal UI
- Flow controls at bottom
- Hide panels
- Escape to exit

#### Share View Mode (Public Links)
- Read-only canvas
- No editing tools
- Limited navigation
- Branding footer

#### Settings Mode (Configuration Pages)
- Standard page layout
- Sidebar navigation
- Form-based content
- No canvas

---

## 2. TOP BAR NAVIGATION

### 2.1 Structure

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Logo] │ [Workspace ▾] │ [Project ▾] │ │ 🔍 Search (⌘K) │ │ 👥 🔔(3) [JD▾] │
└────────┴───────────────┴─────────────┴─┴─────────────────┴─┴─────────────────┘
     │          │              │                │                    │
     │          │              │                │                    │
   Home    Workspace       Project          Search/            User
   Link    Switcher       Switcher         Command            Menu
                                           Palette
```

### 2.2 Logo
**Behavior:**
- Click → Navigate to `/dashboard`
- Always visible
- Responsive: Icon only on mobile

### 2.3 Workspace Switcher
```
┌─────────────────────────────────────┐
│ Acme Corp                        ▾  │
└─────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ 🔍 Search workspaces...             │
├─────────────────────────────────────┤
│ Current                             │
│ ┌─────────────────────────────────┐ │
│ │ 🏢 Acme Corp              ✓     │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ Recent                              │
│ ┌─────────────────────────────────┐ │
│ │ 🏢 Personal                     │ │
│ │ 🏢 Client Projects              │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ + Create Workspace                  │
│ ⚙️ Workspace Settings               │
└─────────────────────────────────────┘
```

**Features:**
- Current workspace highlighted
- Recent workspaces (last 5)
- Search for workspaces
- Quick create
- Settings link

### 2.4 Project Switcher
```
┌─────────────────────────────────────┐
│ E-Commerce Platform              ▾  │
└─────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ 🔍 Search projects...               │
├─────────────────────────────────────┤
│ Current                             │
│ ┌─────────────────────────────────┐ │
│ │ 📊 E-Commerce Platform    ✓     │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ Recent                              │
│ ┌─────────────────────────────────┐ │
│ │ 📊 Payment System               │ │
│ │ 📊 Auth Service                 │ │
│ │ 📊 Analytics Pipeline           │ │
│ └─────────────────────────────────┘ │
├─────────────────────────────────────┤
│ + Create Project                    │
│ 📋 All Projects                     │
└─────────────────────────────────────┘
```

### 2.5 Global Search
```
┌─────────────────────────────────────┐
│ 🔍 Search... (⌘K)                   │
└─────────────────────────────────────┘
```

**Expanded State (Command Palette):**
```
┌─────────────────────────────────────────────────────────────────┐
│ 🔍 Search or type a command...                                  │
├─────────────────────────────────────────────────────────────────┤
│ Recent                                                          │
│   🔷 API Gateway                               Container        │
│   🔷 User Authentication Flow                  Flow             │
│   📊 Container Diagram                         Diagram          │
├─────────────────────────────────────────────────────────────────┤
│ Quick Actions                                                   │
│   ➕ Create new object                         ⌘N               │
│   📊 Create new diagram                        ⌘⇧N              │
│   🔄 Create new flow                           ⌘⇧F              │
│   📤 Export diagram                            ⌘E               │
├─────────────────────────────────────────────────────────────────┤
│ Navigation                                                      │
│   🏠 Go to Dashboard                           ⌘⇧H              │
│   ⚙️ Project Settings                          ⌘,               │
│   👥 Team Members                                               │
├─────────────────────────────────────────────────────────────────┤
│ Type > for commands, @ for pages, # for objects                 │
└─────────────────────────────────────────────────────────────────┘
```

**Search Modes:**
| Prefix | Mode | Example |
|--------|------|---------|
| (none) | Search everything | `api gateway` |
| `>` | Commands | `>export pdf` |
| `@` | Navigate to page | `@settings` |
| `#` | Search objects | `#database` |
| `/` | Search diagrams | `/container` |
| `~` | Search flows | `~checkout` |

### 2.6 User Menu
```
┌─────────────────────────────────────┐
│ [Avatar] John Doe                ▾  │
└─────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ 👤 John Doe                         │
│    john@example.com                 │
├─────────────────────────────────────┤
│ 👤 Profile                          │
│ ⚙️ Preferences                      │
│ ⌨️ Keyboard Shortcuts               │
├─────────────────────────────────────┤
│ 🌙 Dark Mode                  [🔘]  │
├─────────────────────────────────────┤
│ 📚 Documentation                    │
│ 💬 Feedback                         │
│ ❓ Help & Support                   │
├─────────────────────────────────────┤
│ 🚪 Log Out                          │
└─────────────────────────────────────┘
```

---

## 3. BREADCRUMB NAVIGATION

### 3.1 Structure

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ ← Back │ Acme Corp > E-Commerce > Context > Containers > Payment API        │
└────────┴────────────────────────────────────────────────────────────────────┘
    │           │           │          │           │            │
    │           │           │          │           │            │
  Back      Workspace    Project    Level 1    Level 2      Current
  Button                            Diagram    Diagram       Object
```

### 3.2 Breadcrumb Item Types

| Type | Icon | Navigation |
|------|------|------------|
| Workspace | 🏢 | `/workspace/:id` |
| Project | 📊 | `/project/:id` |
| Domain | 📁 | Filter view |
| Diagram (L1) | 🔲 | `/project/:id/diagram/:id` |
| Diagram (L2) | 🔳 | `/project/:id/diagram/:id` |
| Diagram (L3) | ▫️ | `/project/:id/diagram/:id` |
| Object | 🔷 | Select object in diagram |

### 3.3 Truncation Behavior

**Full path (fits):**
```
Acme Corp > E-Commerce > Context > Containers > Payment API
```

**Truncated (too long):**
```
Acme Corp > ... > Containers > Payment API
```

**Dropdown for truncated items:**
```
┌─────────────────────────────────────┐
│ E-Commerce                          │
│ Context                             │
└─────────────────────────────────────┘
```

### 3.4 Back Button Behavior

| Context | Back Action |
|---------|-------------|
| Level 2 diagram | Go to Level 1 |
| Level 3 diagram | Go to Level 2 |
| Object selected | Go to parent diagram |
| Project page | Go to dashboard |
| Settings page | Go to project |

---

## 4. SIDE PANEL NAVIGATION

### 4.1 Tab Structure

```
┌───────────────────────────────────┐
│ [📊] [🌳] [🔄] [🏷️]              │
├───────────────────────────────────┤
│                                   │
│         Tab Content               │
│                                   │
└───────────────────────────────────┘

Tabs:
📊 Diagrams - Diagram tree
🌳 Model - Object hierarchy
🔄 Flows - Flow list
🏷️ Tags - Tag filters
```

### 4.2 Diagrams Tab

```
┌───────────────────────────────────┐
│ Diagrams                    [+]   │
├───────────────────────────────────┤
│ 🔍 Search diagrams...             │
├───────────────────────────────────┤
│ ▼ Context Diagrams                │
│   └── System Context         ●    │
│                                   │
│ ▼ Container Diagrams              │
│   ├── E-Commerce Containers       │
│   └── Payment Containers     ●    │
│                                   │
│ ▼ Component Diagrams              │
│   ├── API Components              │
│   └── Auth Components             │
│                                   │
│ ▶ Deployment Diagrams             │
└───────────────────────────────────┘

● = Currently active diagram
```

**Interactions:**
- Click diagram → Navigate to diagram
- Double-click → Rename (if editable)
- Right-click → Context menu
- Drag → Reorder (within groups)
- [+] → Create new diagram dialog

### 4.3 Model Tab

```
┌───────────────────────────────────┐
│ Model                       [+]   │
├───────────────────────────────────┤
│ 🔍 Search objects...              │
│ [Type ▾] [Status ▾]               │
├───────────────────────────────────┤
│ ▼ Actors                          │
│   ├── 👤 Customer                 │
│   └── 👤 Admin                    │
│                                   │
│ ▼ Systems                         │
│   ▼ 🔷 E-Commerce Platform        │
│     ├── 📦 API Gateway            │
│     ├── 📦 Web Application        │
│     ├── 📦 Database          ●    │
│     └── 📦 Cache                  │
│   ▶ 🔷 Payment System             │
│                                   │
│ ▶ External Systems                │
└───────────────────────────────────┘

● = Currently selected object
```

**Hierarchy:**
```
Actors
├── Person actors
└── System actors

Systems (Internal)
├── System 1
│   ├── Container 1.1
│   │   ├── Component 1.1.1
│   │   └── Component 1.1.2
│   └── Container 1.2
└── System 2

Systems (External)
├── External System 1
└── External System 2

Stores (Data)
├── Databases
├── Caches
└── Queues
```

**Interactions:**
- Click → Select object (highlights in canvas)
- Double-click → Drill into object's diagram
- Right-click → Context menu
- Drag → Move in hierarchy
- Expand/collapse sections

### 4.4 Flows Tab

```
┌───────────────────────────────────┐
│ Flows                       [+]   │
├───────────────────────────────────┤
│ 🔍 Search flows...                │
├───────────────────────────────────┤
│ ▼ User Journeys                   │
│   ├── 🔄 User Registration        │
│   ├── 🔄 Login Flow               │
│   └── 🔄 Checkout Process    ●    │
│                                   │
│ ▼ Technical Flows                 │
│   ├── 🔄 Order Processing         │
│   ├── 🔄 Payment Handling         │
│   └── 🔄 Notification Dispatch    │
│                                   │
│ ▼ Error Scenarios                 │
│   └── 🔄 Payment Failure          │
└───────────────────────────────────┘

● = Currently playing flow
```

**Interactions:**
- Click → Show flow info
- Double-click / Play button → Start playback
- Right-click → Context menu (Edit, Duplicate, Delete)
- [+] → Create new flow

### 4.5 Tags Tab

```
┌───────────────────────────────────┐
│ Tags                              │
├───────────────────────────────────┤
│ Filter by tags:                   │
│                                   │
│ ▼ Status                          │
│   ☑ 🟢 Live                   (32)│
│   ☐ 🟡 Future                 (8) │
│   ☐ 🔴 Deprecated             (3) │
│   ☐ ⚫ Removed                (1) │
│                                   │
│ ▼ Team                            │
│   ☐ 👥 Platform               (15)│
│   ☐ 👥 Payments               (12)│
│   ☐ 👥 Mobile                 (8) │
│                                   │
│ ▼ Compliance                      │
│   ☐ 🔒 GDPR                   (5) │
│   ☐ 🔒 PCI-DSS                (3) │
│                                   │
├───────────────────────────────────┤
│ [Clear All]      Mode: [Include ▾]│
└───────────────────────────────────┘
```

**Filter Modes:**
- **Include**: Show only objects with selected tags
- **Highlight**: Dim objects without selected tags
- **Exclude**: Hide objects with selected tags

---

## 5. CONTEXT MENU NAVIGATION

### 5.1 Object Context Menu

```
Right-click on object:
┌─────────────────────────────────────┐
│ 📂 Drill Down                   ↵   │
│ 📤 Drill Up                     ⌫   │
│ ──────────────────────────────────  │
│ ✏️ Edit Properties              ⌘E  │
│ 📋 Copy                         ⌘C  │
│ 📑 Duplicate                    ⌘D  │
│ 🗑️ Delete                       ⌫   │
│ ──────────────────────────────────  │
│ 🔗 Copy Link                        │
│ 💬 Add Comment                      │
│ 🏷️ Manage Tags                  ▶   │
│ ──────────────────────────────────  │
│ 📊 Show in Diagrams             ▶   │
│ 🔄 Show in Flows                ▶   │
└─────────────────────────────────────┘
```

### 5.2 Canvas Context Menu

```
Right-click on empty canvas:
┌─────────────────────────────────────┐
│ ➕ Add Object                   ▶   │
│    ├── 👤 Actor                     │
│    ├── 🔷 System                    │
│    ├── 📦 Container                 │
│    ├── ⚙️ Component                 │
│    ├── 📁 Group                     │
│    └── 🗄️ Store                     │
│ ──────────────────────────────────  │
│ 📋 Paste                        ⌘V  │
│ ──────────────────────────────────  │
│ 🎯 Fit to View                  ⌘0  │
│ 📐 Toggle Grid                  ⌘G  │
│ ──────────────────────────────────  │
│ ⚙️ Diagram Settings                 │
└─────────────────────────────────────┘
```

### 5.3 Connection Context Menu

```
Right-click on connection:
┌─────────────────────────────────────┐
│ ✏️ Edit Label                       │
│ ✏️ Edit Properties              ⌘E  │
│ ──────────────────────────────────  │
│ ↔️ Reverse Direction                │
│ 📐 Change Line Style            ▶   │
│    ├── ─── Solid                    │
│    ├── --- Dashed                   │
│    └── ··· Dotted                   │
│ ──────────────────────────────────  │
│ 🗑️ Delete                       ⌫   │
└─────────────────────────────────────┘
```

---

## 6. KEYBOARD SHORTCUTS

### 6.1 Global Shortcuts

| Category | Shortcut | Action |
|----------|----------|--------|
| **Navigation** | | |
| | ⌘K | Open command palette |
| | ⌘/ | Show keyboard shortcuts |
| | ⌘⇧H | Go to dashboard |
| | ⌘, | Open settings |
| | Escape | Close modal / deselect |
| **General** | | |
| | ⌘S | Save (if manual save enabled) |
| | ⌘Z | Undo |
| | ⌘⇧Z | Redo |

### 6.2 Canvas Shortcuts

| Category | Shortcut | Action |
|----------|----------|--------|
| **View** | | |
| | Space + Drag | Pan canvas |
| | Scroll | Zoom in/out |
| | ⌘0 | Fit to view |
| | ⌘1 | Zoom to 100% |
| | ⌘2 | Zoom to selection |
| | ⌘+ | Zoom in |
| | ⌘- | Zoom out |
| **Selection** | | |
| | Click | Select object |
| | ⌘Click | Add to selection |
| | ⌘A | Select all |
| | Escape | Deselect all |
| | Tab | Select next object |
| | ⇧Tab | Select previous object |
| **Editing** | | |
| | Delete / Backspace | Delete selected |
| | ⌘C | Copy |
| | ⌘V | Paste |
| | ⌘X | Cut |
| | ⌘D | Duplicate |
| | ⌘E | Edit properties |
| | Arrow keys | Nudge 1px |
| | ⇧ + Arrow | Nudge 10px |
| **Object Creation** | | |
| | A | Add Actor |
| | S | Add System |
| | C | Add Container |
| | P | Add Component |
| | G | Add Group |
| | D | Add Data Store |
| | L | Create connection (link) |
| **Navigation** | | |
| | Enter | Drill down into selected |
| | Backspace | Drill up to parent |

### 6.3 Flow Playback Shortcuts

| Shortcut | Action |
|----------|--------|
| Space | Play / Pause |
| → | Next step |
| ← | Previous step |
| Home | Go to first step |
| End | Go to last step |
| 1-9 | Jump to step N |
| + | Increase speed |
| - | Decrease speed |
| Escape | Exit flow playback |

### 6.4 Shortcut Customization

Users can customize shortcuts in Preferences:

```
┌─────────────────────────────────────────────────────────────────────┐
│ Keyboard Shortcuts                                                  │
├─────────────────────────────────────────────────────────────────────┤
│ 🔍 Search shortcuts...                                              │
├─────────────────────────────────────────────────────────────────────┤
│ Command             │ Shortcut          │ Conflict │               │
│─────────────────────┼───────────────────┼──────────┼───────────────│
│ Undo                │ ⌘Z                │          │ [Reset]       │
│ Redo                │ ⌘⇧Z               │          │ [Reset]       │
│ Open command palette│ ⌘K                │          │ [Reset]       │
│ Add Actor           │ A                 │          │ [Reset]       │
│ Add System          │ S                 │          │ [Reset]       │
│─────────────────────┼───────────────────┼──────────┼───────────────│
│ Custom Shortcut     │ [Record]          │          │               │
├─────────────────────────────────────────────────────────────────────┤
│ [Reset All to Defaults]                                             │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 7. URL ROUTING

### 7.1 Route Structure

```
/ ─────────────────────────────── Landing page
├── /login ────────────────────── Login
├── /register ─────────────────── Registration
├── /reset-password ───────────── Password reset
│   └── /reset-password/:token ── Set new password
├── /verify-email/:token ──────── Email verification
│
├── /share/:linkId ────────────── Public share view
│
├── /welcome ──────────────────── Post-registration welcome
├── /onboarding ───────────────── Onboarding flow
│   ├── /workspace ────────────── Create workspace
│   ├── /invite ───────────────── Invite team
│   └── /template ─────────────── Choose template
│
├── /dashboard ────────────────── Main dashboard
│   ├── /projects ─────────────── All projects
│   ├── /templates ────────────── Template gallery
│   ├── /activity ─────────────── Activity feed
│   └── /notifications ────────── All notifications
│
├── /project/:projectId ───────── Project root
│   ├── / ─────────────────────── Project overview
│   ├── /diagram/:diagramId ───── ⭐ Diagram editor
│   ├── /model ────────────────── Model browser
│   ├── /flows ────────────────── Flows list
│   ├── /tags ─────────────────── Tag management
│   ├── /technologies ─────────── Tech catalog
│   ├── /versions ─────────────── Version history
│   ├── /comments ─────────────── All comments
│   ├── /settings ─────────────── Project settings
│   ├── /sharing ──────────────── Share management
│   ├── /export ───────────────── Export page
│   └── /import ───────────────── Import page
│
├── /workspace/:workspaceId ───── Workspace root
│   ├── /settings ─────────────── Workspace settings
│   ├── /members ──────────────── Member management
│   ├── /teams ────────────────── Team management
│   ├── /billing ──────────────── Billing & subscription
│   └── /analytics ────────────── Usage analytics
│
└── /profile ──────────────────── User profile
    ├── /security ─────────────── Security settings
    ├── /preferences ──────────── User preferences
    └── /shortcuts ────────────── Keyboard shortcuts
```

### 7.2 URL Query Parameters

**Diagram Editor URL:**
```
/project/:projectId/diagram/:diagramId?
  selected=obj1,obj2&       // Selected object IDs
  zoom=0.8&                 // Zoom level
  x=100&                    // Viewport X
  y=200&                    // Viewport Y
  flow=flowId&              // Active flow
  step=3&                   // Flow step
  tags=tag1,tag2&           // Active tag filters
  panel=properties          // Open panel
```

**Share URL:**
```
/share/:linkId?
  flow=flowId&              // Auto-play flow
  step=0&                   // Start step
  autoplay=true             // Auto-start playback
```

### 7.3 Deep Linking Support

All URL parameters are:
- Shareable (copy URL shares exact state)
- Bookmarkable
- Browser history compatible (back/forward)
- SSR-friendly (server can render correct state)

---

## 8. NAVIGATION STATE MANAGEMENT

### 8.1 Navigation Store

```typescript
// $lib/stores/navigation.ts

interface NavigationState {
  // Current location
  currentWorkspaceId: string | null;
  currentProjectId: string | null;
  currentDiagramId: string | null;

  // Breadcrumb
  breadcrumbPath: BreadcrumbItem[];

  // History (for back/forward)
  history: NavigationHistoryEntry[];
  historyIndex: number;

  // UI state
  leftPanelOpen: boolean;
  leftPanelTab: 'diagrams' | 'model' | 'flows' | 'tags';
  leftPanelWidth: number;

  rightPanelOpen: boolean;
  rightPanelWidth: number;

  // Canvas state
  viewport: {
    x: number;
    y: number;
    zoom: number;
  };
  selectedObjectIds: string[];
  selectedConnectionIds: string[];

  // Flow state
  activeFlowId: string | null;
  activeFlowStepIndex: number;
  flowPlaybackState: 'stopped' | 'playing' | 'paused';

  // Filter state
  activeTagFilters: string[];
  tagFilterMode: 'include' | 'highlight' | 'exclude';
  typeFilters: ObjectType[];
  statusFilters: ObjectStatus[];
}

interface BreadcrumbItem {
  id: string;
  label: string;
  shortLabel?: string; // For truncation
  type: 'workspace' | 'project' | 'domain' | 'diagram' | 'object';
  href: string;
  icon?: string;
}

interface NavigationHistoryEntry {
  id: string;
  timestamp: Date;
  diagramId: string;
  viewport: Viewport;
  selectedIds: string[];
  breadcrumb: BreadcrumbItem[];
}
```

### 8.2 Navigation Actions

```typescript
// Navigation actions

// Navigate to diagram
function navigateToDiagram(diagramId: string, options?: {
  selectedIds?: string[];
  viewport?: Viewport;
  pushHistory?: boolean;
}): void;

// Drill down into object
function drillDown(objectId: string): void;

// Drill up to parent
function drillUp(): void;

// History navigation
function goBack(): void;
function goForward(): void;
function canGoBack(): boolean;
function canGoForward(): boolean;

// Panel control
function toggleLeftPanel(): void;
function setLeftPanelTab(tab: string): void;
function toggleRightPanel(): void;

// Selection
function selectObject(id: string, options?: { addToSelection?: boolean }): void;
function selectObjects(ids: string[]): void;
function deselectAll(): void;

// Flow control
function playFlow(flowId: string, startStep?: number): void;
function pauseFlow(): void;
function stopFlow(): void;
function nextFlowStep(): void;
function prevFlowStep(): void;

// Filters
function setTagFilter(tagIds: string[], mode: FilterMode): void;
function clearFilters(): void;
```

### 8.3 URL Sync

Navigation state is bidirectionally synced with URL:

```typescript
// On state change → update URL
$effect(() => {
  const params = new URLSearchParams();

  if (selectedObjectIds.length > 0) {
    params.set('selected', selectedObjectIds.join(','));
  }
  if (activeFlowId) {
    params.set('flow', activeFlowId);
    params.set('step', String(activeFlowStepIndex));
  }
  // ... more params

  goto(`?${params.toString()}`, { replaceState: true });
});

// On URL change → update state
$effect(() => {
  const params = $page.url.searchParams;

  const selected = params.get('selected');
  if (selected) {
    selectedObjectIds = selected.split(',');
  }
  // ... more params
});
```

---

## 9. RESPONSIVE NAVIGATION

### 9.1 Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| Desktop XL | ≥1440px | Full layout, all panels |
| Desktop | ≥1024px | Full layout |
| Tablet | ≥768px | Collapsible panels |
| Mobile | <768px | Bottom nav, modal panels |

### 9.2 Mobile Navigation

```
┌─────────────────────────────────────┐
│ [≡]  E-Commerce Platform    [👤]   │
├─────────────────────────────────────┤
│                                     │
│                                     │
│         Canvas (Full Width)         │
│                                     │
│                                     │
├─────────────────────────────────────┤
│ [📊] [🌳] [🔄] [🏷️] [⚙️]           │
│  │     │     │     │     │          │
│ Dia-  Model Flows Tags  More        │
│ grams                               │
└─────────────────────────────────────┘
```

**Mobile Behaviors:**
- Hamburger menu for workspace/project switching
- Bottom tab bar for main navigation
- Full-screen modal for panels
- Simplified toolbar (essential tools only)
- Touch gestures for pan/zoom
- Swipe to open panels
