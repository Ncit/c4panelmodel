# Extended User Stories

This document contains user stories for the new features added to the backlog (features 4-15, 16-29, 30-44, 45-53, 54-63, 82-91, 92-101, 136-140).

---

## EPIC 16: CANVAS & EDITING EXPERIENCE

### US-200: Smart Snap & Alignment
**As a** diagram editor
**I want to** have objects snap to alignment guides
**So that** I can create visually organized diagrams

**Priority:** P0 (Critical)
**Story Points:** 5

**Acceptance Criteria:**
1. Magnetic alignment guides appear when dragging objects near others
2. Guides show for: left, center, right, top, middle, bottom alignment
3. Auto-distribute spacing between multiple selected nodes
4. Grid snap toggle in toolbar (8px, 16px, 24px options)
5. Golden ratio guides available (optional)
6. Hold Shift to disable snapping temporarily
7. Visual feedback: purple dashed lines for guides
8. Snap threshold configurable in preferences (default 8px)

---

### US-201: Connection Routing Engine
**As a** diagram editor
**I want to** have intelligent connection routing
**So that** lines don't overlap with nodes

**Priority:** P0 (Critical)
**Story Points:** 8

**Acceptance Criteria:**
1. Routing modes:
   - Orthogonal (90° angles) - default
   - Bezier curves with control points
   - Straight lines
2. Auto-route around obstacles (other nodes)
3. Connections re-route automatically when nodes move
4. Manual waypoints: double-click edge to add control point
5. Drag waypoints to adjust path
6. Double-click waypoint to remove
7. Edge style selector in properties panel
8. Global routing preference in settings

---

### US-202: Undo/Redo with Branching
**As a** diagram editor
**I want to** have a visual undo history tree
**So that** I can explore different edit paths

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. History panel shows undo tree (like Photoshop)
2. Each action displayed with:
   - Action name (e.g., "Move Object", "Create Connection")
   - Timestamp
   - Preview thumbnail (optional)
3. Click any history point to restore
4. Branch from any point (creates parallel timeline)
5. Named snapshots: "Save Checkpoint" with custom name
6. History limit: 100 actions (configurable)
7. History survives page refresh within session
8. Clear history button

---

### US-203: Clipboard Intelligence
**As a** diagram editor
**I want to** have smart copy/paste behavior
**So that** pasting preserves context

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Paste with smart positioning (offset from original)
2. Cross-diagram paste within same project
3. Cross-project paste (objects only, no references)
4. "Paste as Reference" vs "Paste as Copy" option
5. Paste preserves internal connections between pasted nodes
6. Duplicate names handled with "(Copy)" suffix
7. Paste in place (Ctrl+Shift+V) at original position
8. Clipboard preview in paste dialog

---

### US-204: Ruler & Measurement Tools
**As a** diagram editor
**I want to** measure distances on canvas
**So that** I can ensure consistent spacing

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. Toggle rulers on canvas edges (top, left)
2. Rulers show pixel/point values
3. Measurement tool: click two points to see distance
4. Distance shown in tooltip during drag
5. Print-safe boundary indicators (A4, Letter sizes)
6. Guides can be dragged from rulers
7. Persistent guides (saved with diagram)

---

### US-205: Canvas Regions & Sections
**As a** diagram editor
**I want to** organize canvas into named regions
**So that** large diagrams are manageable

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. Create region: draw rectangle on canvas
2. Region properties:
   - Name (displays as header)
   - Description
   - Color/style
   - Collapsible (show/hide contents)
3. Collapse region: shows compact card
4. Expand region: shows all children
5. Regions appear in outline panel
6. Navigate to region via command palette
7. Region-based permissions (future)
8. Export region as separate diagram

---

### US-206: Background Customization
**As a** user
**I want to** customize canvas background
**So that** I have a comfortable working environment

**Priority:** P2 (Medium)
**Story Points:** 2

**Acceptance Criteria:**
1. Background options:
   - Solid color
   - Dot grid (default)
   - Line grid
   - Isometric grid
   - None (transparent)
2. Grid size adjustable (8px - 64px)
3. Grid color/opacity adjustable
4. Blueprint theme preset
5. Background image upload (watermark)
6. Per-diagram and global defaults

---

### US-207: Node Grouping Behaviors
**As a** diagram editor
**I want to** group nodes with different behaviors
**So that** I can organize related elements

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Group types:
   - Sticky group: move together, select together
   - Loose group: visual boundary only
   - Parent-child hierarchy: nested containers
2. Create group: select nodes, Ctrl+G
3. Ungroup: Ctrl+Shift+G
4. Group styling: border, background, label
5. Enter group to edit children (double-click)
6. Exit group (Escape or click outside)
7. Groups in model tree

---

### US-208: Locking Mechanisms
**As a** diagram editor
**I want to** lock objects from editing
**So that** I don't accidentally modify them

**Priority:** P2 (Medium)
**Story Points:** 2

**Acceptance Criteria:**
1. Lock modes:
   - Lock position (prevent move/resize)
   - Lock editing (prevent property changes)
   - Lock style (prevent visual changes)
   - Full lock (all of above)
2. Lock indicator: padlock icon on node
3. Lock via context menu or properties panel
4. Locked objects still selectable (for viewing properties)
5. Admin override for locked items
6. Bulk lock/unlock for selection

---

### US-209: Canvas Presets
**As a** user
**I want to** save canvas view configurations
**So that** I can quickly return to specific views

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. Save current view: zoom + pan position
2. Named presets (e.g., "Overview", "Payment Detail")
3. Preset includes:
   - Zoom level
   - Pan position
   - Active filters (optional)
   - Selected region (optional)
4. Quick access via dropdown or keyboard (1-9)
5. Presets saved per diagram
6. Presentation mode cycles through presets

---

## EPIC 17: OBJECT TYPES & PROPERTIES

### US-210: Custom Object Templates
**As a** workspace admin
**I want to** create custom object templates
**So that** team can reuse standardized objects

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. Save any object as template
2. Template includes:
   - Default properties
   - Default style
   - Default tags
   - Default technologies
3. Template library per workspace
4. Parameterized fields (e.g., "{{name}}")
5. Insert from template picker
6. Edit template updates future insertions
7. Template versioning
8. Share templates across workspaces (Pro)

---

### US-211: Object Inheritance
**As a** diagram editor
**I want to** create object variants
**So that** I can have consistent base types

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. Create variant from existing object
2. Variant inherits:
   - Style (overridable)
   - Properties (overridable)
   - Technologies
3. Changes to parent cascade to variants
4. Override indicator on variant properties
5. "Reset to parent" action
6. Variant hierarchy visible in properties

---

### US-212: Conditional Styling
**As a** diagram editor
**I want to** style objects based on properties
**So that** visual appearance reflects state

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. Define style rules:
   - "If status = deprecated, border = red dashed"
   - "If external = true, fill = gray"
2. Rule builder UI with conditions
3. Multiple rules with priority order
4. Rules apply automatically
5. Rules defined at workspace level
6. Preview rule effects
7. Dynamic badges based on metadata

---

### US-213: Computed Properties
**As a** diagram editor
**I want to** have calculated property values
**So that** I can show aggregated data

**Priority:** P3 (Future)
**Story Points:** 5

**Acceptance Criteria:**
1. Formula fields (e.g., "=childCount")
2. Supported functions:
   - count(), sum(), avg()
   - concat(), format()
   - if(), switch()
3. Reference other object properties
4. Auto-recalculate on changes
5. Display computed values in labels
6. Export computed values

---

### US-214: Object States & Variants
**As a** diagram editor
**I want to** define object states
**So that** I can show lifecycle status

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Predefined states:
   - Active (green)
   - Planned (blue, dashed)
   - Deprecated (red, strikethrough)
   - Under Review (yellow)
2. Custom states definable
3. State shown visually on node
4. Filter by state
5. State history tracked
6. State transition rules (optional)

---

### US-215: Object Versioning
**As a** diagram editor
**I want to** track individual object changes
**So that** I can see object evolution

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. Per-object version history
2. View previous versions of object
3. Diff between object versions
4. Restore object to previous state
5. Version history in properties panel
6. Linked to project versions

---

### US-216: Attachments & Assets
**As a** diagram editor
**I want to** attach files to objects
**So that** I can link supporting documents

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. Attach files to any object
2. Supported types: PDF, images, documents
3. File size limit: 10MB per file
4. Preview attachments inline
5. Download attachments
6. Track which objects use which assets
7. Storage quota per workspace

---

## EPIC 18: CONNECTIONS & FLOWS ADVANCED

### US-220: Connection Types Library
**As a** workspace admin
**I want to** define connection types
**So that** team uses consistent relationship styles

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. Predefined types:
   - Sync (solid arrow)
   - Async (dashed arrow)
   - Event (lightning icon)
   - Query (database icon)
   - Depends (dotted line)
2. Custom types with:
   - Name
   - Line style
   - Color
   - Icon
   - Default label
3. Type picker when creating connection
4. Change type in properties
5. Filter diagram by connection type

---

### US-221: Protocol Specification
**As a** diagram editor
**I want to** specify connection protocols
**So that** technical details are documented

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Protocol field on connections:
   - HTTP/HTTPS
   - gRPC
   - WebSocket
   - AMQP/RabbitMQ
   - Kafka
   - GraphQL
   - Custom
2. Protocol icon shown on edge
3. Auto-suggest based on technologies
4. Protocol in export documentation

---

### US-222: Data Flow Annotations
**As a** diagram editor
**I want to** annotate data on connections
**So that** data structures are documented

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. Data schema field on connection
2. JSON schema reference support
3. Field list: "user.id, user.email"
4. Data transformation notes
5. Tooltip shows data details
6. Link to external schema docs

---

### US-223: Connection Health Status
**As a** viewer
**I want to** see connection health status
**So that** I understand system state

**Priority:** P3 (Future)
**Story Points:** 5

**Acceptance Criteria:**
1. Health badge on connections
2. Status: healthy, degraded, down
3. Metrics: latency, error rate
4. Integration with monitoring tools
5. Historical availability
6. Click to see details

---

## EPIC 19: VIEWS & PERSPECTIVES

### US-230: Stakeholder Views
**As a** project editor
**I want to** create views for different audiences
**So that** each stakeholder sees relevant info

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. View types:
   - Executive Summary (high-level)
   - Developer Detail (technical)
   - Security Auditor (security focus)
   - Custom view
2. View configuration:
   - Visible object types
   - Visible properties
   - Visible connections
   - Detail level
3. Save and name views
4. Share view-specific links
5. Default view per audience

---

### US-231: Comparison View
**As a** project member
**I want to** compare two versions side-by-side
**So that** I can understand changes

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. Side-by-side diagram display
2. Overlay mode with diff highlighting
3. Changes highlighted:
   - Green: Added
   - Red: Removed
   - Yellow: Modified
4. Version slider for animation
5. Change list with filters
6. Export comparison as PDF

---

### US-232: Scenario Views
**As a** diagram editor
**I want to** create scenario-based views
**So that** I can show different contexts

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. Predefined scenarios:
   - "Black Friday" (peak load)
   - "Disaster Recovery"
   - "New Region Deployment"
2. Scenario modifies:
   - Object visibility
   - Connection highlighting
   - Annotations overlay
3. Custom scenarios
4. Scenario playback

---

### US-233: Service Mesh View
**As a** platform engineer
**I want to** see service mesh topology
**So that** I understand traffic policies

**Priority:** P3 (Future)
**Story Points:** 5

**Acceptance Criteria:**
1. Istio/Linkerd topology visualization
2. Sidecar proxies shown
3. Traffic policies displayed
4. mTLS indicators
5. Circuit breaker status
6. Import from mesh config

---

### US-234: Event Storming View
**As a** architect
**I want to** use event storming notation
**So that** I can model domain events

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. Event storming palette:
   - Domain events (orange)
   - Commands (blue)
   - Aggregates (yellow)
   - Read models (green)
   - Policies (purple)
   - External systems (pink)
2. Timeline layout
3. Swimlanes by bounded context
4. Convert to C4 mapping

---

## EPIC 20: SEARCH & DISCOVERY ADVANCED

### US-240: Semantic Search
**As a** user
**I want to** search using natural language
**So that** I can find elements intuitively

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. Natural language queries:
   - "services that handle payments"
   - "databases storing user data"
   - "external dependencies"
2. AI-powered query understanding
3. Results ranked by relevance
4. Search suggestions
5. Context-aware results

---

### US-241: Visual Search
**As a** user
**I want to** search by drawing patterns
**So that** I can find similar structures

**Priority:** P3 (Future)
**Story Points:** 8

**Acceptance Criteria:**
1. Draw rough pattern on canvas
2. Find matching structures
3. Shape-based queries
4. Topology matching
5. Results show matching diagrams

---

### US-242: Similar Architecture Finder
**As a** user
**I want to** find similar architectures
**So that** I can learn from existing patterns

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. "Find Similar" on any diagram
2. ML-based similarity matching
3. Results from organization's diagrams
4. Results from public templates
5. Recommend consolidation opportunities

---

### US-243: Compliance Search
**As a** compliance officer
**I want to** search for compliance issues
**So that** I can audit architectures

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. Find non-compliant patterns:
   - "PII without encryption"
   - "External access to database"
   - "Missing authentication"
2. Predefined compliance rules
3. Custom rule definitions
4. Compliance report export

---

## EPIC 21: AUTOMATION & WORKFLOWS

### US-250: Scheduled Operations
**As a** workspace admin
**I want to** schedule automated tasks
**So that** maintenance happens automatically

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. Schedule types:
   - Export diagram (daily/weekly)
   - Health check report
   - External data refresh
   - Backup generation
2. Cron-style scheduling
3. Email notifications on completion
4. Failure alerts
5. Execution history log

---

### US-251: Approval Workflows
**As a** workspace admin
**I want to** require approvals for changes
**So that** architecture changes are reviewed

**Priority:** P1 (High)
**Story Points:** 8

**Acceptance Criteria:**
1. Define approval rules:
   - "Changes to production systems require approval"
   - "New external connections need security review"
2. Multi-stage approvals
3. Approver assignment (role or user)
4. Approval request notifications
5. Approve/reject with comments
6. Audit trail of approvals
7. Auto-merge on approval

---

### US-252: Change Proposals
**As a** diagram editor
**I want to** propose changes for review
**So that** I can collaborate on updates

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. Create proposal from current changes
2. Proposal includes:
   - Title
   - Description
   - Changes summary
   - Affected objects
3. Share proposal for review
4. Reviewers can comment
5. Merge or reject proposal
6. Proposal history

---

### US-253: Batch Operations API
**As a** developer
**I want to** perform bulk updates via API
**So that** I can automate changes

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. REST API endpoints for:
   - Bulk create objects
   - Bulk update properties
   - Bulk delete
   - Bulk tag assignment
2. JSON/CSV input formats
3. Dry-run mode
4. Transaction support
5. Rate limiting
6. API key authentication

---

### US-254: Notification Rules
**As a** user
**I want to** configure notification triggers
**So that** I'm alerted about important changes

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Rule conditions:
   - Object modified
   - Connection added/removed
   - Status changed
   - Approval needed
2. Notification channels:
   - In-app
   - Email
   - Slack webhook
   - Custom webhook
3. Frequency: instant, digest, weekly
4. Filter by object/domain

---

## EPIC 22: ANALYTICS & INSIGHTS

### US-260: Usage Analytics Dashboard
**As a** workspace admin
**I want to** see usage analytics
**So that** I understand engagement

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. Metrics displayed:
   - Most viewed diagrams
   - Active contributors
   - Edit frequency
   - Search terms
2. Time range filters
3. Charts and graphs
4. Export to CSV
5. Trend indicators

---

### US-261: Architecture Metrics Dashboard
**As a** architect
**I want to** see architecture health metrics
**So that** I can assess system quality

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. Metrics:
   - Complexity score per system
   - Coupling index
   - Change frequency heatmap
   - Dependency depth
2. Drill-down to components
3. Historical trends
4. Alerts for thresholds
5. Compare across projects

---

### US-262: Risk Scoring Dashboard
**As a** security architect
**I want to** see risk scores
**So that** I can prioritize security work

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. Risk categories:
   - Security vulnerabilities
   - Single points of failure
   - Technical debt
   - Compliance gaps
2. Score per component
3. Aggregate score per domain
4. Mitigation recommendations
5. Risk trend over time

---

### US-263: Custom Reports Builder
**As a** workspace admin
**I want to** build custom reports
**So that** I can generate tailored insights

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. Drag-and-drop report builder
2. Data sources:
   - Objects
   - Connections
   - Activity
   - Metrics
3. Visualization types:
   - Tables
   - Charts
   - Lists
4. Filters and grouping
5. Schedule report delivery
6. Export to PDF/CSV

---

## EPIC 23: PLATFORM & INFRASTRUCTURE

### US-270: SSO & Enterprise Auth
**As a** enterprise admin
**I want to** configure SSO
**So that** users authenticate via corporate IdP

**Priority:** P1 (High)
**Story Points:** 8

**Acceptance Criteria:**
1. SSO protocols:
   - SAML 2.0
   - OIDC
2. IdP configuration wizard
3. User provisioning:
   - JIT provisioning
   - SCIM sync
4. Attribute mapping
5. MFA enforcement option
6. Session timeout config
7. Audit login events

---

### US-271: On-Premise Installation
**As a** enterprise admin
**I want to** deploy on-premise
**So that** data stays in our infrastructure

**Priority:** P2 (Medium)
**Story Points:** 8

**Acceptance Criteria:**
1. Deployment options:
   - Docker Compose
   - Kubernetes Helm chart
2. Air-gapped support
3. Self-managed updates
4. Backup/restore tools
5. Health monitoring
6. License activation

---

### US-272: Audit Logs
**As a** compliance officer
**I want to** view audit logs
**So that** I can track all system activity

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. Log all actions:
   - User logins
   - Object changes
   - Permission changes
   - Export operations
2. Searchable logs
3. Filter by user, action, date
4. Export logs
5. Retention policy config
6. Immutable storage option

---

### US-273: White-Label Option
**As a** partner/reseller
**I want to** white-label the application
**So that** I can offer under my brand

**Priority:** P3 (Future)
**Story Points:** 5

**Acceptance Criteria:**
1. Custom branding:
   - Logo
   - Colors
   - Favicon
2. Custom domain
3. Custom email templates
4. Hide "Powered by" footer
5. Custom documentation
6. API for brand settings

---

## Status Legend

| Status | Description |
|--------|-------------|
| `planned` | Feature is planned for future development |
| `in-progress` | Currently being developed |
| `designed` | UI/UX designs completed |
| `implemented` | Feature is implemented |
