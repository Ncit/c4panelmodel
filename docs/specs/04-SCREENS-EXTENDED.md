# Extended Screens Specification

This document contains screen specifications for the new features added to the backlog.

---

## 12. CANVAS & EDITING SCREENS

### 12.1 Connection Routing Settings Panel
**Location:** Properties Panel > Connection > Routing
**Purpose:** Configure connection path behavior

**Layout:**
```
┌─────────────────────────────────────────────┐
│ Connection Routing                          │
├─────────────────────────────────────────────┤
│                                             │
│ Routing Style                               │
│ ┌─────────────────────────────────────────┐ │
│ │ ● Orthogonal (90° angles)               │ │
│ │ ○ Bezier Curves                         │ │
│ │ ○ Straight Lines                        │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ ☑ Avoid obstacles (route around nodes)      │
│ ☑ Auto-reroute on node move                 │
│                                             │
│ Corner Radius                               │
│ ┌──────────────────────┐                    │
│ │ [====●====] 8px      │                    │
│ └──────────────────────┘                    │
│                                             │
│ Waypoints                                   │
│ ┌─────────────────────────────────────────┐ │
│ │ • (120, 340)              [✕]           │ │
│ │ • (280, 340)              [✕]           │ │
│ │ [+ Add Waypoint]                        │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ [Reset to Auto-Route]                       │
└─────────────────────────────────────────────┘
```

---

### 12.2 Canvas Regions Manager
**Location:** Left Panel > Regions Tab
**Purpose:** Manage canvas sections

**Layout:**
```
┌─────────────────────────────────────────────┐
│ Regions                    [+ New Region]   │
├─────────────────────────────────────────────┤
│                                             │
│ 🔍 Search regions...                        │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ ▼ 🟦 Frontend Layer                     │ │
│ │   12 objects │ Expanded                 │ │
│ │   [Focus] [Collapse] [•••]              │ │
│ ├─────────────────────────────────────────┤ │
│ │ ▼ 🟩 Backend Services                   │ │
│ │   24 objects │ Expanded                 │ │
│ │   [Focus] [Collapse] [•••]              │ │
│ ├─────────────────────────────────────────┤ │
│ │ ▶ 🟨 Data Layer (collapsed)             │ │
│ │   8 objects │ Collapsed                 │ │
│ │   [Focus] [Expand] [•••]                │ │
│ ├─────────────────────────────────────────┤ │
│ │ ▼ 🟪 External Systems                   │ │
│ │   5 objects │ Expanded                  │ │
│ │   [Focus] [Collapse] [•••]              │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ Orphan Objects (no region): 3               │
│ [Assign to Region]                          │
└─────────────────────────────────────────────┘
```

---

### 12.3 Undo History Panel
**Location:** Sidebar > History Tab
**Purpose:** Visual undo tree with branching

**Layout:**
```
┌─────────────────────────────────────────────┐
│ History                  [Clear] [Settings] │
├─────────────────────────────────────────────┤
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ ● Current                               │ │
│ │ │                                       │ │
│ │ ●── Move "API Gateway" (2:34 PM)       │ │
│ │ │                                       │ │
│ │ ●── Create connection (2:33 PM)        │ │
│ │ │                                       │ │
│ │ ├── Branch: "Try layout B"             │ │
│ │ │   ●── Move 3 objects                 │ │
│ │ │   └── Delete "Old Service"           │ │
│ │ │                                       │ │
│ │ ●── Add "User Service" (2:30 PM)       │ │
│ │ │                                       │ │
│ │ ●── ★ Checkpoint: "Before refactor"    │ │
│ │ │                                       │ │
│ │ ●── Update description (2:25 PM)       │ │
│ │ │                                       │ │
│ │ ●── Initial state                       │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ [Create Checkpoint]                         │
└─────────────────────────────────────────────┘
```

---

## 13. OBJECT MANAGEMENT SCREENS

### 13.1 Object Templates Library
**Route:** `/workspace/:id/templates`
**Purpose:** Manage reusable object templates

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Workspace Nav]                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Object Templates                              [+ Create Template]  │
│                                                                     │
│  [All] [Systems] [Containers] [Components] [Actors] [Custom]       │
│                                                                     │
│  🔍 Search templates...                                             │
│                                                                     │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │ ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐  │ │
│  │ │    [Preview]    │ │    [Preview]    │ │    [Preview]    │  │ │
│  │ │                 │ │                 │ │                 │  │ │
│  │ │ Microservice    │ │ API Gateway     │ │ Database        │  │ │
│  │ │ Container       │ │ Container       │ │ Store           │  │ │
│  │ │                 │ │                 │ │                 │  │ │
│  │ │ Used 24 times   │ │ Used 8 times    │ │ Used 15 times   │  │ │
│  │ │                 │ │                 │ │                 │  │ │
│  │ │ [Use] [Edit]    │ │ [Use] [Edit]    │ │ [Use] [Edit]    │  │ │
│  │ └─────────────────┘ └─────────────────┘ └─────────────────┘  │ │
│  │                                                               │ │
│  │ ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐  │ │
│  │ │    [Preview]    │ │    [Preview]    │ │  + Create New   │  │ │
│  │ │ Message Queue   │ │ Load Balancer   │ │    Template     │  │ │
│  │ │ Container       │ │ Container       │ │                 │  │ │
│  │ └─────────────────┘ └─────────────────┘ └─────────────────┘  │ │
│  └───────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 13.2 Object Template Editor
**Route:** `/workspace/:id/templates/:templateId`
**Purpose:** Create/edit object template

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ ← Templates                                           [Save] [Delete]│
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Edit Template: Microservice Container                              │
│                                                                     │
│  ┌──────────────────────────────┬──────────────────────────────────┐│
│  │                              │                                  ││
│  │      [Template Preview]      │  Template Properties             ││
│  │                              │                                  ││
│  │   ┌──────────────────────┐   │  Name                            ││
│  │   │                      │   │  ┌────────────────────────────┐  ││
│  │   │    {{name}}          │   │  │ Microservice Container     │  ││
│  │   │                      │   │  └────────────────────────────┘  ││
│  │   │    [Container]       │   │                                  ││
│  │   │                      │   │  Type                            ││
│  │   │    {{description}}   │   │  ┌────────────────────────────┐  ││
│  │   │                      │   │  │ Container                [▾]│  ││
│  │   └──────────────────────┘   │  └────────────────────────────┘  ││
│  │                              │                                  ││
│  │                              │  Default Technologies            ││
│  │                              │  ┌────────────────────────────┐  ││
│  │                              │  │ [Docker] [Kubernetes] [+]  │  ││
│  │                              │  └────────────────────────────┘  ││
│  │                              │                                  ││
│  │                              │  Default Tags                    ││
│  │                              │  ┌────────────────────────────┐  ││
│  │                              │  │ [backend] [api] [+]        │  ││
│  │                              │  └────────────────────────────┘  ││
│  │                              │                                  ││
│  │                              │  ☑ Include default description   ││
│  │                              │  ☐ Mark as external by default   ││
│  └──────────────────────────────┴──────────────────────────────────┘│
│                                                                     │
│  Parameters (variables in {{brackets}})                             │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ {{name}}        - Object name (required)                     │   │
│  │ {{description}} - Object description (optional)              │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 13.3 Connection Types Editor
**Route:** `/workspace/:id/settings/connection-types`
**Purpose:** Define custom connection types

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Workspace Settings Nav]                                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Connection Types                           [+ Add Connection Type] │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Type        │ Style      │ Color   │ Default Label │ Actions│   │
│  ├─────────────┼────────────┼─────────┼───────────────┼────────┤   │
│  │ ──→ Sync    │ Solid      │ #6B7280 │ "Uses"        │ [Edit] │   │
│  │ --→ Async   │ Dashed     │ #60A5FA │ "Sends"       │ [Edit] │   │
│  │ ⚡→ Event   │ Dotted     │ #F59E0B │ "Publishes"   │ [Edit] │   │
│  │ 🔍→ Query   │ Solid      │ #10B981 │ "Queries"     │ [Edit] │   │
│  │ ◇→ Depends  │ Dashed     │ #8B5CF6 │ "Depends on"  │ [Edit] │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  ─────────────────────────────────────────────────────────────────  │
│                                                                     │
│  Edit Connection Type                                               │
│                                                                     │
│  Name                                                               │
│  ┌───────────────────────────────────────────────────┐             │
│  │ Event                                              │             │
│  └───────────────────────────────────────────────────┘             │
│                                                                     │
│  Line Style           Color           Arrow Style                   │
│  ┌─────────────┐     ┌─────────┐     ┌─────────────┐               │
│  │ Dotted   [▾]│     │ #F59E0B │     │ Arrow    [▾]│               │
│  └─────────────┘     └─────────┘     └─────────────┘               │
│                                                                     │
│  Default Label                Icon                                  │
│  ┌────────────────────────┐  ┌────────────────────────┐            │
│  │ Publishes              │  │ ⚡ lightning        [▾]│            │
│  └────────────────────────┘  └────────────────────────┘            │
│                                                                     │
│  [Cancel]                                              [Save Type]  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 14. VIEWS & PERSPECTIVES SCREENS

### 14.1 Stakeholder Views Manager
**Route:** `/project/:id/views`
**Purpose:** Create and manage audience-specific views

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Project Nav]                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Stakeholder Views                                    [+ New View]  │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ ┌───────────────────────────────────────────────────────┐   │   │
│  │ │ 👔 Executive Summary                                   │   │   │
│  │ │ High-level overview for leadership                     │   │   │
│  │ │ Shows: Systems, External actors                        │   │   │
│  │ │ Hides: Components, Internal connections                │   │   │
│  │ │                                      [Open] [Edit] [•••]│   │   │
│  │ └───────────────────────────────────────────────────────┘   │   │
│  │                                                             │   │
│  │ ┌───────────────────────────────────────────────────────┐   │   │
│  │ │ 💻 Developer Detail                                    │   │   │
│  │ │ Technical view for engineering teams                   │   │   │
│  │ │ Shows: All objects, technologies, protocols            │   │   │
│  │ │ Hides: Nothing                                         │   │   │
│  │ │                                      [Open] [Edit] [•••]│   │   │
│  │ └───────────────────────────────────────────────────────┘   │   │
│  │                                                             │   │
│  │ ┌───────────────────────────────────────────────────────┐   │   │
│  │ │ 🔒 Security Auditor                                    │   │   │
│  │ │ Security-focused view for compliance                   │   │   │
│  │ │ Shows: All + security annotations, data flows          │   │   │
│  │ │ Highlights: External connections, data stores          │   │   │
│  │ │                                      [Open] [Edit] [•••]│   │   │
│  │ └───────────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 14.2 Comparison View Screen
**Route:** `/project/:id/compare`
**Purpose:** Compare two versions side-by-side

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ Compare Versions                                         [× Close]  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────────────────┐  ⟷  ┌─────────────────────────┐       │
│  │ v1.0 (Base)         [▾]│     │ v2.0 (Current)       [▾]│       │
│  └─────────────────────────┘     └─────────────────────────┘       │
│                                                                     │
│  View: ○ Side-by-Side  ● Overlay  ○ Slider                         │
│                                                                     │
│  ┌────────────────────────────────────────────────────────────────┐│
│  │                                                                ││
│  │     ┌─────────────┐         ┌─────────────┐                   ││
│  │     │   [Green]   │         │   [Yellow]  │                   ││
│  │     │  +New API   │────────▶│  ~Modified  │                   ││
│  │     │   Gateway   │         │   Database  │                   ││
│  │     └─────────────┘         └─────────────┘                   ││
│  │                                                                ││
│  │     ┌─────────────┐         ┌─────────────┐                   ││
│  │     │   [Red]     │         │   [Normal]  │                   ││
│  │     │  -Removed   │         │   Unchanged │                   ││
│  │     │   Service   │         │   Service   │                   ││
│  │     └─────────────┘         └─────────────┘                   ││
│  │                                                                ││
│  └────────────────────────────────────────────────────────────────┘│
│                                                                     │
│  Changes Summary                                                    │
│  ┌────────────────────────────────────────────────────────────────┐│
│  │ 🟢 Added (3)        │ 🔴 Removed (1)      │ 🟡 Modified (5)   ││
│  │ + API Gateway       │ - Legacy Service    │ ~ Database         ││
│  │ + Cache Layer       │                     │ ~ User Service     ││
│  │ + New Connection    │                     │ ~ Auth Service     ││
│  └────────────────────────────────────────────────────────────────┘│
│                                                                     │
│  [Export Diff Report]                                               │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 15. AUTOMATION & WORKFLOWS SCREENS

### 15.1 Approval Workflows Dashboard
**Route:** `/workspace/:id/approvals`
**Purpose:** Manage approval requests and rules

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Workspace Nav]                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Approvals                                                          │
│                                                                     │
│  [Pending (5)] [Approved] [Rejected] [Rules]                       │
│                                                                     │
│  Pending Approvals                                                  │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ ┌───────────────────────────────────────────────────────┐   │   │
│  │ │ 🔶 Add external payment gateway                        │   │   │
│  │ │ Project: E-Commerce Platform                           │   │   │
│  │ │ Requested by: Alice • 2 hours ago                      │   │   │
│  │ │ Rule: "External connections require security review"   │   │   │
│  │ │                                                        │   │   │
│  │ │ Changes: +1 system, +2 connections                     │   │   │
│  │ │                                                        │   │   │
│  │ │ [View Details]        [Approve ✓]  [Reject ✕]         │   │   │
│  │ └───────────────────────────────────────────────────────┘   │   │
│  │                                                             │   │
│  │ ┌───────────────────────────────────────────────────────┐   │   │
│  │ │ 🔶 Modify production database schema                   │   │   │
│  │ │ Project: Auth Service                                  │   │   │
│  │ │ Requested by: Bob • 1 day ago                          │   │   │
│  │ │ Rule: "Production changes require DBA approval"        │   │   │
│  │ │                                                        │   │   │
│  │ │ [View Details]        [Approve ✓]  [Reject ✕]         │   │   │
│  │ └───────────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  [Configure Approval Rules →]                                       │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 15.2 Change Proposals List
**Route:** `/project/:id/proposals`
**Purpose:** View and manage change proposals

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Project Nav]                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Change Proposals                              [+ Create Proposal]  │
│                                                                     │
│  [Open (3)] [Under Review (2)] [Merged] [Closed]                   │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ #12 Migrate to microservices architecture                   │   │
│  │ ──────────────────────────────────────────────────────────  │   │
│  │ 📝 Open • Created by Alice • 3 days ago                     │   │
│  │                                                              │   │
│  │ Summary:                                                     │   │
│  │ Decompose monolith into 5 microservices                     │   │
│  │                                                              │   │
│  │ Changes: +5 containers, +12 connections, -1 system          │   │
│  │                                                              │   │
│  │ 💬 4 comments • 👁 12 views                                  │   │
│  │                                                              │   │
│  │ [View Proposal]  [Start Review]                             │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ #11 Add caching layer                                       │   │
│  │ ──────────────────────────────────────────────────────────  │   │
│  │ 🔍 Under Review • Created by Bob • 1 week ago               │   │
│  │                                                              │   │
│  │ Reviewers: John ✓, Sarah (pending)                          │   │
│  │                                                              │   │
│  │ [View Proposal]  [Merge]  [Close]                           │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 15.3 Automation Rules Editor
**Route:** `/workspace/:id/settings/automation`
**Purpose:** Configure automated triggers and actions

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Workspace Settings Nav]                                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Automation Rules                                   [+ Create Rule] │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Rule: Notify on external connection                         │   │
│  │ ──────────────────────────────────────────────────────────  │   │
│  │ Status: ● Active                                            │   │
│  │                                                              │   │
│  │ WHEN: Connection created                                     │   │
│  │ IF: Target object is marked as "External"                    │   │
│  │ THEN: Send Slack notification to #security-alerts           │   │
│  │                                                              │   │
│  │ Triggered: 12 times (last: 2 hours ago)                     │   │
│  │                                                              │   │
│  │ [Edit]  [Disable]  [Delete]                                 │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Rule: Weekly health check export                            │   │
│  │ ──────────────────────────────────────────────────────────  │   │
│  │ Status: ● Active                                            │   │
│  │                                                              │   │
│  │ WHEN: Schedule (Every Monday 9:00 AM)                        │   │
│  │ IF: Always                                                   │   │
│  │ THEN: Export health report and email to architects@acme.com │   │
│  │                                                              │   │
│  │ [Edit]  [Disable]  [Delete]                                 │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 16. ANALYTICS & INSIGHTS SCREENS

### 16.1 Analytics Dashboard
**Route:** `/workspace/:id/analytics`
**Purpose:** Overview of workspace analytics

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Workspace Nav]                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Analytics Dashboard                    [Last 30 days ▾] [Export]  │
│                                                                     │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐  │
│  │   Views     │ │   Edits     │ │  Comments   │ │  Users      │  │
│  │   1,234     │ │    456      │ │     89      │ │    12       │  │
│  │   ↑ 12%     │ │   ↑ 5%      │ │   ↓ 3%     │ │   ↑ 2       │  │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘  │
│                                                                     │
│  Activity Over Time                                                 │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │     ╭──╮                                                     │   │
│  │    ╱    ╲     ╭────╮                                        │   │
│  │   ╱      ╲   ╱      ╲    ╭╮                                 │   │
│  │  ╱        ╲─╱        ╲──╱  ╲────                            │   │
│  │ ──────────────────────────────────────────                   │   │
│  │ Jan    Feb    Mar    Apr    May    Jun                       │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  ┌────────────────────────────────┬────────────────────────────┐   │
│  │ Most Viewed Diagrams           │ Top Contributors           │   │
│  │ ──────────────────────────     │ ────────────────────────   │   │
│  │ 1. System Context (342 views)  │ 1. John Doe (89 edits)     │   │
│  │ 2. Payment Flow (234 views)    │ 2. Alice Smith (67 edits)  │   │
│  │ 3. Auth Service (198 views)    │ 3. Bob Johnson (45 edits)  │   │
│  │ 4. Data Pipeline (156 views)   │ 4. Carol White (32 edits)  │   │
│  │ 5. User Journey (134 views)    │ 5. Dave Brown (21 edits)   │   │
│  └────────────────────────────────┴────────────────────────────┘   │
│                                                                     │
│  [View Detailed Analytics →]                                        │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 16.2 Architecture Metrics Screen
**Route:** `/project/:id/metrics`
**Purpose:** View architecture health metrics

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Project Nav]                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Architecture Metrics                                  [Refresh]   │
│                                                                     │
│  Overall Health Score: 78/100  🟢 Good                              │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Metric              │ Score │ Status │ Trend    │ Details   │   │
│  ├─────────────────────┼───────┼────────┼──────────┼───────────┤   │
│  │ Complexity          │ 72    │ 🟡     │ ↑ +5     │ [View]    │   │
│  │ Coupling Index      │ 85    │ 🟢     │ → 0      │ [View]    │   │
│  │ Documentation       │ 65    │ 🟡     │ ↑ +12    │ [View]    │   │
│  │ Single Points       │ 45    │ 🔴     │ ↓ -8     │ [View]    │   │
│  │ External Deps       │ 90    │ 🟢     │ → 0      │ [View]    │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  Complexity Heatmap                                                 │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                                                              │   │
│  │     [🟢 Low]  [🟡 Medium]  [🔴 High]                        │   │
│  │                                                              │   │
│  │     ┌──────────┐         ┌──────────┐                       │   │
│  │     │ 🟢 Auth  │────────▶│ 🟡 API   │                       │   │
│  │     │  Service │         │ Gateway  │                       │   │
│  │     └──────────┘         └────┬─────┘                       │   │
│  │                               │                              │   │
│  │     ┌──────────┐         ┌────▼─────┐                       │   │
│  │     │ 🔴 Order │◀────────│ 🟡 User  │                       │   │
│  │     │ Service  │         │ Service  │                       │   │
│  │     └──────────┘         └──────────┘                       │   │
│  │                                                              │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 16.3 Risk Scoring Dashboard
**Route:** `/project/:id/risk`
**Purpose:** View and manage architecture risks

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Project Nav]                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Risk Assessment                                     [Run Analysis] │
│                                                                     │
│  Risk Score: 62/100  🟡 Moderate Risk                               │
│                                                                     │
│  Risk Categories                                                    │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Category            │ Score │ Issues │ Action Required      │   │
│  ├─────────────────────┼───────┼────────┼──────────────────────┤   │
│  │ 🔒 Security         │ 55    │ 4      │ 2 critical           │   │
│  │ 🔄 Availability     │ 70    │ 2      │ 1 high               │   │
│  │ 📊 Performance      │ 80    │ 1      │ None                 │   │
│  │ 🧩 Complexity       │ 45    │ 5      │ 3 medium             │   │
│  │ 📋 Compliance       │ 60    │ 3      │ 1 high               │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  Critical Issues                                                    │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 🔴 Database exposed to public internet                      │   │
│  │    Component: User Database                                  │   │
│  │    Mitigation: Move to private subnet, use VPN               │   │
│  │    [View] [Mark Resolved] [Accept Risk]                      │   │
│  ├─────────────────────────────────────────────────────────────┤   │
│  │ 🔴 No authentication on internal API                        │   │
│  │    Component: Order Service API                              │   │
│  │    Mitigation: Implement service mesh mTLS                   │   │
│  │    [View] [Mark Resolved] [Accept Risk]                      │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 17. PLATFORM & ADMIN SCREENS

### 17.1 SSO Configuration Screen
**Route:** `/workspace/:id/settings/sso`
**Purpose:** Configure enterprise SSO

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Workspace Settings Nav]                                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Single Sign-On (SSO) Configuration                                 │
│                                                                     │
│  Status: ● SSO Enabled                                              │
│                                                                     │
│  Identity Provider                                                  │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Provider Type                                                │   │
│  │ ┌─────────────────────────────────────────────────────────┐ │   │
│  │ │ SAML 2.0                                             [▾]│ │   │
│  │ └─────────────────────────────────────────────────────────┘ │   │
│  │                                                              │   │
│  │ IdP Metadata URL                                             │   │
│  │ ┌─────────────────────────────────────────────────────────┐ │   │
│  │ │ https://idp.acme.com/metadata.xml                       │ │   │
│  │ └─────────────────────────────────────────────────────────┘ │   │
│  │                                                              │   │
│  │ Entity ID                                                    │   │
│  │ ┌─────────────────────────────────────────────────────────┐ │   │
│  │ │ https://app.example.com/saml/acme-corp                  │ │   │
│  │ └─────────────────────────────────────────────────────────┘ │   │
│  │                                                              │   │
│  │ [Upload IdP Certificate]                                     │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  Attribute Mapping                                                  │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Email     ←  user.email                                     │   │
│  │ Name      ←  user.displayName                               │   │
│  │ Groups    ←  user.groups                                    │   │
│  │ [+ Add Mapping]                                              │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  Options                                                            │
│  ☑ Allow JIT (Just-in-Time) provisioning                           │
│  ☑ Require MFA for all users                                       │
│  ☐ Force SSO (disable password login)                              │
│                                                                     │
│  [Test Connection]                                   [Save Settings] │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 17.2 Audit Logs Screen
**Route:** `/workspace/:id/settings/audit`
**Purpose:** View system audit logs

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Workspace Settings Nav]                                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Audit Logs                                            [Export CSV] │
│                                                                     │
│  Filters                                                            │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ [All Actions ▾]  [All Users ▾]  [Last 7 days ▾]  🔍 Search  │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ Time       │ User        │ Action           │ Details       │   │
│  ├────────────┼─────────────┼──────────────────┼───────────────┤   │
│  │ 2:34 PM    │ John Doe    │ object.create    │ Added "Cache  │   │
│  │            │             │                  │ Service"      │   │
│  ├────────────┼─────────────┼──────────────────┼───────────────┤   │
│  │ 2:30 PM    │ Alice Smith │ member.invite    │ Invited bob@  │   │
│  │            │             │                  │ acme.com      │   │
│  ├────────────┼─────────────┼──────────────────┼───────────────┤   │
│  │ 2:15 PM    │ System      │ auth.login       │ John Doe from │   │
│  │            │             │                  │ 192.168.1.1   │   │
│  ├────────────┼─────────────┼──────────────────┼───────────────┤   │
│  │ 1:45 PM    │ Bob Johnson │ project.export   │ Exported PDF  │   │
│  │            │             │                  │ "E-Commerce"  │   │
│  ├────────────┼─────────────┼──────────────────┼───────────────┤   │
│  │ 1:30 PM    │ John Doe    │ version.create   │ Created v2.0  │   │
│  │            │             │                  │ "Q2 Release"  │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  [← Prev]  Page 1 of 156  [Next →]                                  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Summary

### New Screens Added:

| Category | Screens |
|----------|---------|
| Canvas & Editing | 3 screens (Routing, Regions, History) |
| Object Management | 3 screens (Templates Library, Editor, Connection Types) |
| Views & Perspectives | 2 screens (Stakeholder Views, Comparison) |
| Automation & Workflows | 3 screens (Approvals, Proposals, Automation Rules) |
| Analytics & Insights | 3 screens (Dashboard, Metrics, Risk) |
| Platform & Admin | 2 screens (SSO, Audit Logs) |
| **Total** | **16 new screens** |
