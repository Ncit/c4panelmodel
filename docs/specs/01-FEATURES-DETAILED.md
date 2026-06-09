# Detailed Feature Specification

## 1. CORE MODELING FEATURES

### 1.1 C4 Model Implementation

#### 1.1.1 Level 1: System Context Diagram
**Purpose:** Show the big picture - how your software system fits into the world.

**Features:**
- Display the system under development at the center
- Show external actors (users, roles, personas)
- Show external systems that interact with your system
- High-level relationships with simple labels
- Suitable for non-technical stakeholders

**Visual Specifications:**
| Element | Shape | Default Color | Border |
|---------|-------|---------------|--------|
| Person/Actor | Rounded rectangle with head icon | #438DD5 | 2px solid #2E6DB4 |
| Internal System | Rounded rectangle | #438DD5 | 2px solid #2E6DB4 |
| External System | Rounded rectangle | #999999 | 2px dashed #666666 |
| Enterprise Boundary | Dashed rectangle (optional) | transparent | 1px dashed #666666 |

**Behavior:**
- Double-click on internal system → drill down to Container diagram
- Hover shows tooltip with description
- Click shows properties panel
- Context menu for quick actions

#### 1.1.2 Level 2: Container Diagram
**Purpose:** Zoom into the system boundary to show high-level technology choices and responsibilities.

**Features:**
- Show all containers within the system
- Containers = separately deployable/runnable units
- Types: Web app, API, Database, File system, Message queue, etc.
- Show inter-container communication
- Show external dependencies

**Visual Specifications:**
| Element | Shape | Default Color | Border |
|---------|-------|---------------|--------|
| Web Application | Rectangle with browser icon | #438DD5 | 2px solid #2E6DB4 |
| API/Service | Rectangle with gear icon | #438DD5 | 2px solid #2E6DB4 |
| Database | Cylinder shape | #438DD5 | 2px solid #2E6DB4 |
| Message Queue | Rectangle with queue icon | #438DD5 | 2px solid #2E6DB4 |
| File Storage | Rectangle with folder icon | #438DD5 | 2px solid #2E6DB4 |
| External Container | Same shapes | #999999 | 2px dashed #666666 |

**Behavior:**
- Double-click on container → drill down to Component diagram
- Technology badge shown on container
- Connection labels show protocol (HTTP, gRPC, AMQP, etc.)

#### 1.1.3 Level 3: Component Diagram
**Purpose:** Decompose containers into their major structural building blocks.

**Features:**
- Show components/modules within a container
- Show component responsibilities
- Show relationships between components
- Show external dependencies at component level

**Visual Specifications:**
| Element | Shape | Default Color | Border |
|---------|-------|---------------|--------|
| Component | Rectangle with component icon | #85BBF0 | 2px solid #5D9BD4 |
| Interface | Lollipop notation (optional) | #85BBF0 | 1px solid #5D9BD4 |

#### 1.1.4 Level 4: Code Diagram (Optional)
**Purpose:** Show how a component is implemented (UML class diagrams, etc.)

**Features:**
- Optional implementation
- Can link to external tools (IDE, UML tools)
- Auto-generate from code analysis (future)
- Reality links to source files

---

### 1.2 Model Object Types

#### 1.2.1 Actor (Person/External User)
```typescript
interface Actor {
  id: string;
  type: 'ACTOR';
  subtype: 'person' | 'system' | 'robot';
  name: string;
  displayDescription?: string;
  detailedDescription?: string;
  icon: string; // URL or icon-id
  isExternal: true; // Always external
  metadata?: Record<string, any>;
}
```

**Visual Properties:**
- Shape: Rounded rectangle with avatar/icon
- Minimum size: 120x80px
- Maximum label length: 50 chars (truncate with ellipsis)
- Description shown below name (max 2 lines)

**Subtypes:**
| Subtype | Icon | Use Case |
|---------|------|----------|
| Person | 👤 User silhouette | Human users |
| System | 🖥️ Computer | External software systems |
| Robot | 🤖 Robot | Automated processes, bots |

#### 1.2.2 System
```typescript
interface System {
  id: string;
  type: 'SYSTEM';
  name: string;
  displayDescription?: string;
  detailedDescription?: string;
  icon?: string;
  isExternal: boolean;
  status: 'LIVE' | 'FUTURE' | 'DEPRECATED' | 'REMOVED';
  ownerTeamId?: string;
  technologies?: string[];
  links?: ExternalLink[];
  tags?: string[];
  metadata?: Record<string, any>;

  // Hierarchy
  children?: Container[]; // Nested containers
}
```

**Visual Properties:**
- Shape: Large rounded rectangle
- Minimum size: 200x120px
- Shows expand/collapse indicator if has children
- Badge shows child count
- Technology icons in corner

#### 1.2.3 Container
```typescript
interface Container {
  id: string;
  type: 'CONTAINER';
  containerType: ContainerType;
  name: string;
  displayDescription?: string;
  detailedDescription?: string;
  icon?: string;
  isExternal: boolean;
  status: ObjectStatus;
  ownerTeamId?: string;
  technologies: string[]; // Required for containers
  links?: ExternalLink[];
  tags?: string[];
  metadata?: Record<string, any>;

  // Hierarchy
  parentId: string; // Parent system
  children?: Component[];
}

type ContainerType =
  | 'web_app'
  | 'mobile_app'
  | 'desktop_app'
  | 'api'
  | 'service'
  | 'serverless'
  | 'database'
  | 'cache'
  | 'message_queue'
  | 'file_storage'
  | 'cdn'
  | 'search_engine'
  | 'other';
```

**Container Type Icons:**
| Type | Icon | Description |
|------|------|-------------|
| web_app | 🌐 | Browser-based application |
| mobile_app | 📱 | iOS/Android application |
| desktop_app | 🖥️ | Native desktop application |
| api | ⚡ | REST/GraphQL API |
| service | ⚙️ | Background service |
| serverless | λ | Lambda/Cloud Function |
| database | 🗄️ | Relational/NoSQL database |
| cache | 💨 | Redis/Memcached |
| message_queue | 📨 | Kafka/RabbitMQ/SQS |
| file_storage | 📁 | S3/GCS/Blob storage |
| cdn | 🌍 | Content delivery network |
| search_engine | 🔍 | Elasticsearch/Algolia |

#### 1.2.4 Component
```typescript
interface Component {
  id: string;
  type: 'COMPONENT';
  componentType: ComponentType;
  name: string;
  displayDescription?: string;
  detailedDescription?: string;
  icon?: string;
  isExternal: boolean;
  status: ObjectStatus;
  ownerTeamId?: string;
  technologies?: string[];
  links?: ExternalLink[];
  tags?: string[];
  metadata?: Record<string, any>;

  // Hierarchy
  parentId: string; // Parent container

  // Code linking
  sourceFile?: string;
  sourceLineStart?: number;
  sourceLineEnd?: number;
}

type ComponentType =
  | 'controller'
  | 'service'
  | 'repository'
  | 'model'
  | 'utility'
  | 'middleware'
  | 'handler'
  | 'factory'
  | 'adapter'
  | 'gateway'
  | 'other';
```

#### 1.2.5 Group
```typescript
interface Group {
  id: string;
  type: 'GROUP';
  name: string;
  description?: string;
  color?: string;
  style: 'solid' | 'dashed' | 'dotted';

  // Visual only - no hierarchy
  containedObjectIds: string[];
}
```

**Purpose:** Visual grouping without model hierarchy
- Used for visual organization
- No drill-down capability
- Objects can belong to multiple groups
- Groups can be nested visually

#### 1.2.6 Store (Data Store)
```typescript
interface Store {
  id: string;
  type: 'STORE';
  storeType: StoreType;
  name: string;
  displayDescription?: string;
  detailedDescription?: string;
  icon?: string;
  isExternal: boolean;
  status: ObjectStatus;
  technologies: string[];

  // Store-specific
  engine?: string; // PostgreSQL, MongoDB, Redis, etc.
  version?: string;
  connectionString?: string; // Masked
  schema?: string; // Link to schema docs
}

type StoreType =
  | 'relational_db'
  | 'document_db'
  | 'key_value'
  | 'graph_db'
  | 'time_series'
  | 'search'
  | 'cache'
  | 'queue'
  | 'file_system'
  | 'blob_storage';
```

---

### 1.3 Object Properties (Detailed)

#### 1.3.1 Basic Properties
| Property | Type | Required | Description |
|----------|------|----------|-------------|
| id | string | Auto | Unique identifier (CUID) |
| type | enum | Yes | Object type (ACTOR, SYSTEM, etc.) |
| name | string | Yes | Display name (3-100 chars) |
| displayDescription | string | No | Short description (max 200 chars) |
| detailedDescription | string | No | Full description (Markdown, max 10000 chars) |

#### 1.3.2 Visual Properties
| Property | Type | Required | Description |
|----------|------|----------|-------------|
| icon | string | No | Icon URL or predefined icon ID |
| color | string | No | Override default color (#RRGGBB) |
| borderColor | string | No | Override border color |
| textColor | string | No | Override text color |
| opacity | number | No | 0-1, default 1 |
| fontSize | number | No | Override font size (10-24px) |

#### 1.3.3 Classification Properties
| Property | Type | Required | Description |
|----------|------|----------|-------------|
| isExternal | boolean | No | External to system boundary |
| status | enum | No | LIVE, FUTURE, DEPRECATED, REMOVED |
| criticality | enum | No | HIGH, MEDIUM, LOW |
| tier | enum | No | TIER_1, TIER_2, TIER_3 (SLA) |

#### 1.3.4 Organization Properties
| Property | Type | Required | Description |
|----------|------|----------|-------------|
| domainId | string | No | Assigned domain |
| ownerTeamId | string | No | Owning team |
| ownerUserId | string | No | Individual owner |
| costCenter | string | No | Budget allocation |

#### 1.3.5 Technology Properties
| Property | Type | Required | Description |
|----------|------|----------|-------------|
| technologies | string[] | Varies | Assigned technologies |
| language | string | No | Primary programming language |
| framework | string | No | Primary framework |
| runtime | string | No | Runtime environment |
| hosting | string | No | Hosting platform |

#### 1.3.6 Documentation Properties
| Property | Type | Required | Description |
|----------|------|----------|-------------|
| links | ExternalLink[] | No | External documentation links |
| repositoryUrl | string | No | Source code repository |
| documentationUrl | string | No | Primary docs URL |
| apiSpecUrl | string | No | OpenAPI/GraphQL spec |
| runbookUrl | string | No | Operations runbook |

```typescript
interface ExternalLink {
  id: string;
  label: string;
  url: string;
  type: 'documentation' | 'repository' | 'api_spec' | 'monitoring' | 'runbook' | 'other';
  icon?: string;
}
```

#### 1.3.7 Custom Metadata
```typescript
interface CustomField {
  key: string;
  label: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'url' | 'email' | 'select';
  value: any;
  options?: string[]; // For select type
  required?: boolean;
  validation?: string; // Regex pattern
}
```

---

### 1.4 Connections (Detailed)

#### 1.4.1 Connection Data Model
```typescript
interface Connection {
  id: string;
  projectId: string;

  // Endpoints
  sourceId: string;
  targetId: string;
  sourceHandle?: string; // Specific connection point
  targetHandle?: string;

  // Labels
  label?: string;
  description?: string;

  // Visual
  direction: 'outgoing' | 'bidirectional' | 'none';
  lineStyle: 'solid' | 'dashed' | 'dotted';
  linePath: 'bezier' | 'straight' | 'step' | 'smoothstep';
  strokeWidth: number; // 1-5px
  color?: string;
  animated: boolean;

  // Technical
  technology?: string; // HTTP, gRPC, WebSocket, etc.
  protocol?: string; // REST, GraphQL, AMQP, etc.
  port?: number;
  isAsync: boolean;

  // Via (for message brokers)
  viaObjectId?: string;

  // Metadata
  tags?: string[];
  metadata?: Record<string, any>;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}
```

#### 1.4.2 Connection Types by Technology
| Technology | Default Style | Default Animation | Label Format |
|------------|---------------|-------------------|--------------|
| HTTP/REST | Solid | None | "REST/HTTP" |
| gRPC | Solid | None | "gRPC" |
| GraphQL | Solid | None | "GraphQL" |
| WebSocket | Dashed | Pulse | "WebSocket" |
| Message Queue | Dashed | Flow dots | "via {Queue}" |
| Database | Solid | None | "SQL/NoSQL" |
| File System | Dotted | None | "Reads/Writes" |
| Event Bus | Dashed | Flow dots | "Publishes/Subscribes" |

#### 1.4.3 Connection Handles
Each object has 12 connection points:
```
        T1   T2   T3
       ┌──●────●────●──┐
    L1 ●               ● R1
       │               │
    L2 ●    OBJECT     ● R2
       │               │
    L3 ●               ● R3
       └──●────●────●──┘
        B1   B2   B3
```

Handle positions:
- Top: T1, T2, T3 (left, center, right)
- Right: R1, R2, R3 (top, middle, bottom)
- Bottom: B1, B2, B3 (left, center, right)
- Left: L1, L2, L3 (top, middle, bottom)

#### 1.4.4 Connection via Intermediary
For event-driven architectures:
```
┌─────────┐         ┌─────────┐         ┌─────────┐
│ Service │ ──via── │  Kafka  │ ──via── │ Service │
│    A    │         │  Topic  │         │    B    │
└─────────┘         └─────────┘         └─────────┘

Connection stored as:
{
  sourceId: "service-a",
  targetId: "service-b",
  viaObjectId: "kafka-topic",
  isAsync: true,
  technology: "Kafka",
  label: "OrderCreated event"
}
```

---

## 2. DIAGRAMMING FEATURES

### 2.1 Canvas Operations

#### 2.1.1 Viewport Controls
| Action | Mouse | Keyboard | Touch |
|--------|-------|----------|-------|
| Pan | Middle-click drag | Space + drag | Two-finger drag |
| Zoom in | Scroll up | Ctrl + = | Pinch out |
| Zoom out | Scroll down | Ctrl + - | Pinch in |
| Zoom to fit | - | Ctrl + 0 | Double-tap (2 fingers) |
| Zoom to 100% | - | Ctrl + 1 | - |
| Zoom to selection | - | Ctrl + 2 | - |

**Zoom Levels:**
- Minimum: 10%
- Maximum: 400%
- Default: Fit to content
- Step: 10%

#### 2.1.2 Selection Operations
| Action | Mouse | Keyboard |
|--------|-------|----------|
| Select single | Click | Tab (cycle) |
| Add to selection | Ctrl + click | Shift + Tab |
| Box select | Drag (from empty space) | - |
| Select all | - | Ctrl + A |
| Deselect all | Click empty space | Escape |
| Select connected | - | Ctrl + Shift + A |
| Invert selection | - | Ctrl + I |

#### 2.1.3 Grid and Alignment
**Grid Settings:**
```typescript
interface GridSettings {
  enabled: boolean;
  size: number; // 10, 20, 40, 80px
  type: 'dots' | 'lines' | 'none';
  color: string;
  opacity: number;
  snapToGrid: boolean;
  snapThreshold: number; // pixels
}
```

**Alignment Guides:**
- Show when dragging objects
- Snap to object edges
- Snap to object centers
- Show distance measurements
- Configurable snap threshold (5-20px)

#### 2.1.4 Minimap
```typescript
interface MinimapSettings {
  enabled: boolean;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  width: number; // 120-240px
  height: number; // 80-160px
  showViewport: boolean;
  interactive: boolean; // Click to navigate
  showNodeColors: boolean;
}
```

### 2.2 Object Manipulation

#### 2.2.1 Transform Operations
| Operation | Mouse | Keyboard |
|-----------|-------|----------|
| Move | Drag | Arrow keys (1px), Shift+Arrow (10px) |
| Resize | Drag corner/edge handles | - |
| Rotate | Drag rotation handle | R (90°), Shift+R (-90°) |

**Resize Handles:**
```
    ●─────────────────●
    │                 │
    ●      NODE       ●
    │                 │
    ●─────────────────●

Corner handles: Proportional resize
Edge handles: Single dimension resize
```

**Constraints:**
- Minimum node size: 80x60px
- Maximum node size: 800x600px
- Maintain aspect ratio: Hold Shift
- Resize from center: Hold Alt

#### 2.2.2 Arrangement Operations
**Align Options:**
| Alignment | Description |
|-----------|-------------|
| Align Left | Align left edges to leftmost object |
| Align Center (H) | Align horizontal centers |
| Align Right | Align right edges to rightmost object |
| Align Top | Align top edges to topmost object |
| Align Middle (V) | Align vertical centers |
| Align Bottom | Align bottom edges to bottommost object |

**Distribute Options:**
| Distribution | Description |
|--------------|-------------|
| Distribute Horizontally | Equal horizontal spacing |
| Distribute Vertically | Equal vertical spacing |
| Space Evenly (H) | Equal gaps horizontally |
| Space Evenly (V) | Equal gaps vertically |

**Z-Order Operations:**
| Operation | Keyboard |
|-----------|----------|
| Bring to Front | Ctrl + Shift + ] |
| Bring Forward | Ctrl + ] |
| Send to Back | Ctrl + Shift + [ |
| Send Backward | Ctrl + [ |

#### 2.2.3 Copy/Paste Operations
```typescript
interface ClipboardData {
  type: 'diagram-objects';
  version: string;
  objects: ModelObject[];
  connections: Connection[];
  sourceProjectId: string;
  sourceDiagramId: string;
  copiedAt: Date;
}
```

**Paste Behavior:**
- Paste offset: +20px, +20px from original
- Generate new IDs
- Maintain relative positions
- Copy internal connections
- External connections become orphaned

**Cross-Diagram Paste:**
- Validate object compatibility
- Map technologies if different catalogs
- Preserve tags if same project
- Create new tags if different project (with prompt)

### 2.3 Connection Manipulation

#### 2.3.1 Creating Connections
**Method 1: Drag from Handle**
1. Hover over source object → handles appear
2. Click and drag from handle
3. Connection line follows cursor
4. Drop on target handle
5. Connection created (opens label dialog)

**Method 2: Click-to-Connect**
1. Click source handle (turns blue)
2. Click target handle
3. Connection created

**Method 3: Quick Connect (Keyboard)**
1. Select source object
2. Press 'C' for connect mode
3. Click target object
4. Connection created (center to center)

#### 2.3.2 Editing Connections
**Reconnect:**
- Drag endpoint to new target
- Invalid targets grayed out
- Shows preview while dragging

**Add Waypoints:**
- Double-click on edge to add waypoint
- Drag waypoint to adjust path
- Double-click waypoint to remove

**Edge Routing:**
```typescript
type EdgePath =
  | 'bezier'      // Smooth curve
  | 'straight'    // Direct line
  | 'step'        // Right-angle path
  | 'smoothstep'; // Rounded right-angle
```

#### 2.3.3 Connection Validation
```typescript
interface ConnectionRules {
  // Valid source → target combinations
  validConnections: {
    [sourceType: string]: string[]; // Target types
  };

  // Self-connections allowed?
  allowSelfConnection: boolean;

  // Duplicate connections allowed?
  allowDuplicates: boolean;

  // Max connections per handle
  maxConnectionsPerHandle: number;
}

// Default rules
const defaultRules: ConnectionRules = {
  validConnections: {
    'ACTOR': ['SYSTEM', 'CONTAINER'],
    'SYSTEM': ['SYSTEM', 'CONTAINER', 'STORE'],
    'CONTAINER': ['CONTAINER', 'COMPONENT', 'STORE'],
    'COMPONENT': ['COMPONENT', 'STORE'],
    'STORE': [], // Stores are targets only
  },
  allowSelfConnection: false,
  allowDuplicates: false,
  maxConnectionsPerHandle: 10,
};
```

### 2.4 Undo/Redo System

#### 2.4.1 History Management
```typescript
interface HistoryEntry {
  id: string;
  timestamp: Date;
  type: HistoryActionType;
  description: string;

  // For undo/redo
  undo: () => void;
  redo: () => void;

  // For grouping
  groupId?: string;
}

type HistoryActionType =
  | 'object.create'
  | 'object.update'
  | 'object.delete'
  | 'object.move'
  | 'object.resize'
  | 'connection.create'
  | 'connection.update'
  | 'connection.delete'
  | 'selection.change'
  | 'viewport.change'
  | 'batch'; // Multiple actions
```

**History Settings:**
- Max history entries: 100
- Group rapid changes (e.g., typing)
- Persist history per session
- Clear on diagram close

#### 2.4.2 Batch Operations
Actions performed within 500ms are grouped:
- Multiple object moves (drag)
- Typing in text fields
- Rapid style changes

---

## 3. DIAGRAMS & VIEWS

### 3.1 Diagram Types

#### 3.1.1 System Context Diagram (Level 1)
```typescript
interface ContextDiagram extends Diagram {
  level: 'CONTEXT';

  // Allowed object types
  allowedTypes: ['ACTOR', 'SYSTEM'];

  // Default layout
  defaultLayout: 'radial'; // System in center, actors around

  // Boundaries
  enterpriseBoundary?: {
    enabled: boolean;
    label: string;
    style: BoundaryStyle;
  };
}
```

#### 3.1.2 Container Diagram (Level 2)
```typescript
interface ContainerDiagram extends Diagram {
  level: 'CONTAINER';
  parentSystemId: string; // System being decomposed

  // Allowed object types
  allowedTypes: ['ACTOR', 'SYSTEM', 'CONTAINER', 'STORE'];

  // System boundary
  systemBoundary: {
    enabled: boolean;
    label: string;
    style: BoundaryStyle;
  };
}
```

#### 3.1.3 Component Diagram (Level 3)
```typescript
interface ComponentDiagram extends Diagram {
  level: 'COMPONENT';
  parentContainerId: string; // Container being decomposed

  // Allowed object types
  allowedTypes: ['CONTAINER', 'COMPONENT', 'STORE'];

  // Container boundary
  containerBoundary: {
    enabled: boolean;
    label: string;
    style: BoundaryStyle;
  };
}
```

#### 3.1.4 Deployment Diagram
```typescript
interface DeploymentDiagram extends Diagram {
  level: 'DEPLOYMENT';

  // Infrastructure nodes
  deploymentNodes: DeploymentNode[];

  // Allowed object types
  allowedTypes: ['DEPLOYMENT_NODE', 'CONTAINER', 'INFRASTRUCTURE'];
}

interface DeploymentNode {
  id: string;
  name: string;
  type: 'cloud_region' | 'availability_zone' | 'cluster' | 'server' | 'container_runtime';
  provider?: 'aws' | 'azure' | 'gcp' | 'on_premise';
  children?: DeploymentNode[];
  deployedContainers: string[];
}
```

#### 3.1.5 Dynamic Diagram (Flow-based)
```typescript
interface DynamicDiagram extends Diagram {
  level: 'DYNAMIC';

  // Associated flow
  flowId: string;

  // Only shows objects involved in flow
  filteredByFlow: boolean;

  // Sequence numbering
  showSequenceNumbers: boolean;
}
```

### 3.2 Diagram Management

#### 3.2.1 Diagram CRUD Operations
```typescript
interface DiagramService {
  // Create
  createDiagram(data: CreateDiagramInput): Promise<Diagram>;
  createFromTemplate(templateId: string): Promise<Diagram>;
  duplicateDiagram(diagramId: string): Promise<Diagram>;

  // Read
  getDiagram(diagramId: string): Promise<Diagram>;
  getDiagramsByProject(projectId: string): Promise<Diagram[]>;
  getDiagramHierarchy(projectId: string): Promise<DiagramTree>;

  // Update
  updateDiagram(diagramId: string, data: UpdateDiagramInput): Promise<Diagram>;
  updateViewport(diagramId: string, viewport: Viewport): Promise<void>;

  // Delete
  deleteDiagram(diagramId: string): Promise<void>;
  archiveDiagram(diagramId: string): Promise<void>;
}
```

#### 3.2.2 Diagram Organization
```typescript
interface DiagramFolder {
  id: string;
  name: string;
  parentId?: string;
  order: number;
  diagrams: string[]; // Diagram IDs
  children: DiagramFolder[];
}

// Diagram can be in multiple folders (like tags)
interface DiagramFolderAssignment {
  diagramId: string;
  folderId: string;
  order: number;
}
```

### 3.3 Navigation System

#### 3.3.1 Drill-Down Navigation
```typescript
interface NavigationAction {
  type: 'drill-down' | 'drill-up' | 'jump' | 'back' | 'forward';
  fromDiagramId: string;
  toDiagramId: string;
  targetObjectId?: string;
  viewport?: Viewport;
}

// Navigation history
interface NavigationHistory {
  entries: NavigationEntry[];
  currentIndex: number;

  canGoBack(): boolean;
  canGoForward(): boolean;
  goBack(): NavigationEntry;
  goForward(): NavigationEntry;
  push(entry: NavigationEntry): void;
}
```

#### 3.3.2 Breadcrumb Structure
```typescript
interface BreadcrumbItem {
  id: string;
  label: string;
  type: 'project' | 'domain' | 'system' | 'container' | 'component';
  diagramId?: string;
  objectId?: string;
}

// Example breadcrumb path:
// E-Commerce > Payments Domain > Payment System > Payment API > Auth Controller
// [project]    [domain]          [system]         [container]   [component]
```

#### 3.3.3 Object Preview on Hover
```typescript
interface ObjectPreview {
  objectId: string;
  name: string;
  type: ObjectType;
  description?: string;
  status: ObjectStatus;
  technologies: Technology[];
  childCount: number;
  connectionCount: number;
  thumbnail?: string; // Base64 or URL

  // Quick actions
  actions: PreviewAction[];
}

interface PreviewAction {
  label: string;
  icon: string;
  action: 'drill-down' | 'edit' | 'view-details' | 'copy-link';
}
```

---

## 4. FLOWS (SEQUENCE VISUALIZATION)

### 4.1 Flow Data Model

```typescript
interface Flow {
  id: string;
  projectId: string;
  diagramId?: string; // Primary diagram for this flow

  // Metadata
  name: string;
  description?: string;
  category?: string;
  tags?: string[];

  // Steps
  steps: FlowStep[];

  // Playback settings
  playbackSettings: PlaybackSettings;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

interface PlaybackSettings {
  autoPlay: boolean;
  stepDuration: number; // ms per step
  highlightDuration: number; // ms for highlight
  animationStyle: 'fade' | 'pulse' | 'flow';
  showStepNumbers: boolean;
  showDescriptions: boolean;
  loopPlayback: boolean;
}
```

### 4.2 Flow Step Types (Detailed)

#### 4.2.1 Introduction Step
```typescript
interface IntroductionStep {
  type: 'INTRODUCTION';
  title: string;
  description?: string;

  // Show all participants upfront
  showParticipants: boolean;
  participantIds?: string[]; // Specific objects to highlight

  // Visual
  backgroundColor?: string;
  duration: number; // ms
}
```

**Purpose:** Set the scene before the flow begins
- Shows flow title and description
- Optionally highlights all participating objects
- User can see what objects will be involved

#### 4.2.2 Message Step
```typescript
interface MessageStep {
  type: 'MESSAGE';

  // Communication
  sourceObjectId: string;
  targetObjectId: string;
  connectionId?: string; // Use existing connection or create virtual

  // Labels
  label: string; // e.g., "HTTP POST /orders"
  description?: string;

  // Direction
  direction: 'forward' | 'response'; // Response reverses arrow

  // Technical details
  technology?: string;
  protocol?: string;
  payload?: string; // JSON example

  // Visual
  duration: number;
  animationStyle: 'arrow' | 'dots' | 'pulse';
}
```

**Visual Behavior:**
1. Source object highlights
2. Animated line travels to target
3. Target object highlights
4. Description panel shows details

#### 4.2.3 Process Step
```typescript
interface ProcessStep {
  type: 'PROCESS';

  // Single object action
  objectId: string;

  // Description
  label: string; // e.g., "Validate payment details"
  description?: string;

  // Visual
  duration: number;
  icon?: string; // Gear, database, etc.
}
```

**Purpose:** Show internal processing within a single object
- Object pulses or glows
- Icon shows type of processing
- No connection animation

#### 4.2.4 Alternate Path Step
```typescript
interface AlternatePathStep {
  type: 'ALTERNATE_PATH';

  // Condition
  condition: string; // e.g., "Payment method?"

  // Paths (mutually exclusive)
  paths: FlowPath[];

  // Default path (optional)
  defaultPathIndex?: number;
}

interface FlowPath {
  id: string;
  name: string; // e.g., "Credit Card", "PayPal"
  condition?: string; // e.g., "method === 'credit_card'"
  steps: FlowStep[];
}
```

**Visual Behavior:**
- Shows decision diamond
- Lists available paths
- User can choose path or auto-play default
- Paths converge after completion

#### 4.2.5 Parallel Path Step
```typescript
interface ParallelPathStep {
  type: 'PARALLEL_PATH';

  // Description
  label: string; // e.g., "Notify all services"

  // Concurrent paths
  paths: FlowPath[];

  // Sync behavior
  waitForAll: boolean; // Wait for all paths to complete
}
```

**Visual Behavior:**
- Shows fork bar
- All paths animate simultaneously
- Shows join bar when complete
- Progress indicator for each path

#### 4.2.6 Sub-flow Reference
```typescript
interface SubflowStep {
  type: 'SUBFLOW';

  // Reference
  flowId: string;
  flowName: string; // For display

  // Behavior
  expandInline: boolean; // Show steps inline or link

  // Pass-through data
  inputMapping?: Record<string, string>;
  outputMapping?: Record<string, string>;
}
```

**Purpose:** Reference another flow without duplicating steps
- Click to navigate to sub-flow
- Or expand inline
- Maintains flow hierarchy

#### 4.2.7 Information Step
```typescript
interface InformationStep {
  type: 'INFORMATION';

  // Content
  title?: string;
  content: string; // Markdown supported

  // Visual
  position: 'overlay' | 'panel' | 'tooltip';
  style: 'info' | 'warning' | 'success' | 'tip';

  // Optional object focus
  focusObjectId?: string;
}
```

**Purpose:** Add contextual information without object interaction
- Notes, explanations, caveats
- Can highlight specific object
- Doesn't affect flow sequence

#### 4.2.8 Conclusion Step
```typescript
interface ConclusionStep {
  type: 'CONCLUSION';

  // Summary
  title: string;
  summary?: string;

  // Outcomes
  outcomes?: FlowOutcome[];

  // Next actions
  relatedFlows?: string[];
}

interface FlowOutcome {
  label: string;
  type: 'success' | 'failure' | 'info';
  description?: string;
}
```

### 4.3 Flow Playback

#### 4.3.1 Playback Controls
```typescript
interface FlowPlayer {
  // State
  flowId: string;
  currentStepIndex: number;
  isPlaying: boolean;
  isPaused: boolean;
  playbackSpeed: number; // 0.5x, 1x, 2x

  // Methods
  play(): void;
  pause(): void;
  stop(): void;
  nextStep(): void;
  previousStep(): void;
  goToStep(index: number): void;
  setSpeed(speed: number): void;

  // Events
  onStepChange: (step: FlowStep) => void;
  onComplete: () => void;
  onError: (error: Error) => void;
}
```

#### 4.3.2 Visual Effects During Playback
| Element | Effect | Duration |
|---------|--------|----------|
| Active source | Blue glow + pulse | 500ms |
| Active target | Blue glow | 500ms |
| Active connection | Animated dots/arrow | 1000ms |
| Inactive objects | 50% opacity | - |
| Step description | Slide-in panel | 300ms |
| Path highlight | Dashed outline | - |

#### 4.3.3 Keyboard Controls During Playback
| Key | Action |
|-----|--------|
| Space | Play/Pause |
| → | Next step |
| ← | Previous step |
| Home | Go to start |
| End | Go to end |
| 1-9 | Go to step N |
| Escape | Exit playback |
| + | Speed up |
| - | Slow down |

---

## 5. ORGANIZATION & METADATA

### 5.1 Domains

#### 5.1.1 Domain Structure
```typescript
interface Domain {
  id: string;
  projectId: string;
  parentId?: string; // For nested domains

  // Metadata
  name: string;
  description?: string;
  color?: string;
  icon?: string;

  // Organization
  order: number;
  ownerTeamId?: string;

  // Relationships
  children: Domain[];
  objects: ModelObject[];

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}
```

#### 5.1.2 Domain Hierarchy Example
```
Enterprise
├── Customer Domain
│   ├── Customer Management
│   │   └── [Customer Service, Customer DB]
│   └── Customer Support
│       └── [Ticketing System, Support Portal]
├── Order Domain
│   ├── Order Processing
│   │   └── [Order Service, Order DB, Payment Gateway]
│   └── Fulfillment
│       └── [Warehouse System, Shipping Service]
└── Shared Kernel
    └── [Auth Service, Notification Service]
```

### 5.2 Tags System

#### 5.2.1 Tag Data Model
```typescript
interface TagGroup {
  id: string;
  projectId: string;

  // Metadata
  name: string;
  description?: string;

  // Settings
  allowMultiple: boolean; // Can object have multiple tags from this group?
  required: boolean; // Must objects have a tag from this group?
  exclusive: boolean; // Tags in this group are mutually exclusive

  // Visual
  order: number;
  collapsed: boolean; // UI state

  // Tags
  tags: Tag[];
}

interface Tag {
  id: string;
  groupId: string;

  // Metadata
  name: string;
  description?: string;

  // Visual
  color: string; // #RRGGBB
  icon?: string;
  order: number;

  // Usage count (computed)
  objectCount?: number;
}
```

#### 5.2.2 Predefined Tag Groups
| Group | Tags | Purpose |
|-------|------|---------|
| Status | Live, Future, Deprecated, Removed | Lifecycle state |
| Criticality | High, Medium, Low | Business criticality |
| Data Classification | Public, Internal, Confidential, Restricted | Security |
| Compliance | GDPR, HIPAA, PCI-DSS, SOC2 | Regulatory |
| Environment | Production, Staging, Development | Deployment |
| Team | (Custom per org) | Ownership |

#### 5.2.3 Tag Filtering
```typescript
interface TagFilter {
  mode: 'include' | 'exclude';
  operator: 'AND' | 'OR';
  tagIds: string[];
}

// Filter examples:
// Show only "Live" AND "High criticality"
// Hide "Deprecated" OR "Removed"
// Show "GDPR" compliance objects
```

#### 5.2.4 Tag Pinning (for Flows)
```typescript
interface PinnedTag {
  tagId: string;
  highlightStyle: 'border' | 'background' | 'badge';
  color: string;
}

// During flow playback, pinned tags add visual emphasis
// e.g., Highlight all "PCI-DSS" objects during payment flow
```

### 5.3 Technology Catalog

#### 5.3.1 Technology Data Model
```typescript
interface Technology {
  id: string;

  // Metadata
  name: string;
  vendor?: string;
  category: TechnologyCategory;
  subcategory?: string;
  description?: string;

  // Visual
  icon: string; // URL or icon-id
  color?: string;

  // Links
  websiteUrl?: string;
  documentationUrl?: string;
  githubUrl?: string;

  // Versioning
  versions?: TechnologyVersion[];
  latestVersion?: string;

  // Classification
  isOpenSource: boolean;
  license?: string;

  // Custom (per project)
  isCustom: boolean;
  projectId?: string; // null for global
}

type TechnologyCategory =
  | 'language'
  | 'framework'
  | 'database'
  | 'cache'
  | 'message_queue'
  | 'search'
  | 'monitoring'
  | 'ci_cd'
  | 'cloud_provider'
  | 'container'
  | 'api'
  | 'auth'
  | 'testing'
  | 'other';
```

#### 5.3.2 Pre-populated Technologies (Sample)
| Category | Technologies |
|----------|--------------|
| Languages | TypeScript, JavaScript, Python, Java, Go, Rust, C#, Ruby |
| Frameworks | React, Vue, Angular, Svelte, Next.js, Express, Django, Spring |
| Databases | PostgreSQL, MySQL, MongoDB, Redis, Elasticsearch, DynamoDB |
| Message Queues | Kafka, RabbitMQ, AWS SQS, Google Pub/Sub, NATS |
| Cloud | AWS, Azure, GCP, Cloudflare, Vercel, Railway |
| Containers | Docker, Kubernetes, ECS, Cloud Run |
| CI/CD | GitHub Actions, GitLab CI, Jenkins, CircleCI |
| Monitoring | Datadog, New Relic, Prometheus, Grafana |
| Auth | Auth0, Okta, Clerk, Firebase Auth |

### 5.4 Team Ownership

#### 5.4.1 Ownership Model
```typescript
interface ObjectOwnership {
  objectId: string;

  // Primary owner
  ownerTeamId?: string;
  ownerUserId?: string;

  // Additional stakeholders
  contributors?: string[]; // User IDs
  reviewers?: string[]; // User IDs

  // Responsibility
  responsibilityType: 'full' | 'shared' | 'advisory';

  // Metadata
  assignedAt: Date;
  assignedBy: string;
  notes?: string;
}
```

#### 5.4.2 Ownership Reports
```typescript
interface OwnershipReport {
  // Coverage metrics
  totalObjects: number;
  objectsWithOwner: number;
  coveragePercent: number;

  // By team
  byTeam: {
    teamId: string;
    teamName: string;
    objectCount: number;
    objects: { id: string; name: string; type: string }[];
  }[];

  // Unowned objects
  unownedObjects: ModelObject[];
}
```

---

## 6. ADVANCED FEATURES

### 6.1 Smart Layout Engine

#### 6.1.1 Auto-Arrangement Algorithms
```typescript
interface LayoutAlgorithm {
  id: string;
  name: string;
  description: string;
 适用场景: LayoutUseCase[];
  parameters: LayoutParameter[];
}

type LayoutUseCase =
  | 'system_context'
  | 'container_decomposition'
  | 'component_structure'
  | 'deployment_topology'
  | 'flow_sequence';

interface LayoutParameter {
  name: string;
  type: 'number' | 'boolean' | 'enum';
  defaultValue: any;
  minValue?: number;
  maxValue?: number;
  options?: string[];
}
```

**Predefined Algorithms:**
| Algorithm | Best For | Parameters |
|-----------|----------|------------|
| Force-Directed | Complex interconnected systems | Node repulsion, edge attraction, iterations |
| Hierarchical | Tree-like structures | Direction, spacing, layer alignment |
| Circular | Peer-to-peer architectures | Radius, angular distribution |
| Grid | Microservices topology | Rows, columns, cell padding |
| Organic | Natural groupings | Cluster strength, boundary margin |

#### 6.1.2 Layout Templates
```typescript
interface LayoutTemplate {
  id: string;
  name: string;
  category: 'c4_standard' | 'industry' | 'custom';
 适用Level: DiagramLevel[];
  description: string;
  previewImageUrl?: string;
  
  // Template configuration
  algorithm: string;
  parameters: Record<string, any>;
  
  // Positioning rules
  rules: LayoutRule[];
}

interface LayoutRule {
  condition: LayoutCondition;
  action: LayoutAction;
}

interface LayoutCondition {
  objectType: ObjectType;
  relationship?: 'connected_to' | 'child_of' | 'sibling_of';
  relatedObjectType?: ObjectType;
}

interface LayoutAction {
  type: 'position' | 'group' | 'style' | 'connection';
  parameters: Record<string, any>;
}
```

### 6.2 Architecture Intelligence

#### 6.2.1 Pattern Recognition
```typescript
interface ArchitecturePattern {
  id: string;
  name: string;
  category: PatternCategory;
  description: string;
  
  // Detection criteria
  indicators: PatternIndicator[];
  confidenceThreshold: number; // 0-1
  
  // Recommendations
  suggestions: PatternSuggestion[];
  antiPatterns: string[]; // Patterns this conflicts with
}

type PatternCategory =
  | 'microservices'
  | 'layered'
  | 'event_driven'
  | 'cqrs'
  | 'clean_architecture'
  | 'hexagonal'
  | 'security'
  | 'performance';

interface PatternIndicator {
  type: 'structure' | 'connection' | 'technology' | 'behavior';
  condition: string; // e.g., "more than 3 services depend on database"
}

interface PatternSuggestion {
  type: 'improvement' | 'risk' | 'opportunity';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  suggestedActions: string[];
}
```

#### 6.2.2 Health Scoring
```typescript
interface ArchitectureHealthScore {
  overallScore: number; // 0-100
  
  // Dimension scores
  completeness: ScoreDimension;
  consistency: ScoreDimension;
  standards: ScoreDimension;
  documentation: ScoreDimension;
  maintainability: ScoreDimension;
  
  // Issues summary
  criticalIssues: HealthIssue[];
  warnings: HealthIssue[];
  recommendations: Recommendation[];
}

interface ScoreDimension {
  score: number; // 0-100
  weight: number; // Relative importance
  metrics: Metric[];
}

interface HealthIssue {
  id: string;
  type: 'missing_field' | 'orphaned_object' | 'inconsistent_naming' | 'anti_pattern' | 'outdated';
  severity: 'critical' | 'high' | 'medium' | 'low';
  objectId?: string;
  description: string;
  location: string; // Path/reference
}
```

### 6.3 Living Documentation

#### 6.3.1 Markdown Support
```typescript
interface DocumentationConfig {
  // Where to store documentation
  storage: 'embedded' | 'external_repo' | 'wiki';
  
  // Generation settings
  format: 'markdown' | 'html' | 'pdf';
  template: DocumentationTemplate;
  
  // Automation
  autoGenerate: boolean;
  trigger: 'save' | 'version' | 'schedule';
  schedule?: string; // cron expression
}

interface DocumentationTemplate {
  header: string; // Markdown template
  objectSection: string;
  connectionSection: string;
  footer: string;
  
  // Variables available:
  // {{diagram.name}}, {{object.name}}, {{connection.label}}, etc.
}
```

#### 6.3.2 Code Generation
```typescript
interface CodeGenerationTarget {
  id: string;
  name: string;
  format: 'plantuml' | 'mermaid' | 'structurizr' | 'custom';
  
  // Template configuration
  template: string;
  fileExtension: string;
  
  // Output settings
  outputPath: string;
  fileNamePattern: string; // e.g., "{{diagram.slug}}.puml"
}

// Example PlantUML template
const plantUmlTemplate = `
@startuml {{diagram.name}}
!define RECTANGLE class

{{#each objects}}
{{this.type}} {{this.id}} [
  {{this.name}}
  ----
  {{this.description}}
]
{{/each}}

{{#each connections}}
{{this.sourceId}} --> {{this.targetId}} : {{this.label}}
{{/each}}

@enduml
`;

### 6.4 AI-Powered Assistance

#### 6.4.1 Natural Language Processing
```typescript
interface NLProcessor {
  // Convert natural language to diagram elements
  parseArchitectureDescription(text: string): ParsedArchitecture;
  
  // Generate suggestions from partial descriptions
  suggestCompletions(partial: Partial<ModelObject>): Suggestion[];
  
  // Validate architecture against descriptions
  validateConsistency(diagram: Diagram, description: string): ValidationResult[];
}

interface ParsedArchitecture {
  objects: ParsedObject[];
  connections: ParsedConnection[];
  confidence: number; // 0-1
  
  // Uncertain elements requiring user confirmation
  unresolved: UnresolvedElement[];
}

interface UnresolvedElement {
  type: 'object' | 'connection' | 'property';
  text: string;
  suggestions: Suggestion[];
}

// Example usage:
// Input: "The web app talks to the user service which stores data in PostgreSQL"
// Output: Creates WebApp -> UserService -> PostgreSQL with appropriate types
```

#### 6.4.2 Intelligent Recommendations
```typescript
interface RecommendationEngine {
  // Suggest improvements based on current state
  analyzeArchitecture(diagram: Diagram): Recommendation[];
  
  // Recommend technologies based on patterns
  suggestTechnologies(context: TechnologyContext): TechnologySuggestion[];
  
  // Identify potential issues
  detectAntiPatterns(diagram: Diagram): AntiPatternIssue[];
}

interface TechnologyContext {
  containerType: ContainerType;
  existingStack: string[];
  requirements: string[];
  constraints: string[];
}

interface TechnologySuggestion {
  technology: Technology;
  confidence: number; // 0-1
  reasons: string[];
  alternatives: Technology[];
  migrationPath?: string;
}

interface AntiPatternIssue {
  id: string;
  pattern: AntiPattern;
  affectedObjects: string[];
  severity: 'high' | 'medium' | 'low';
  explanation: string;
  suggestedFix: string;
}
```

#### 6.4.3 Voice-to-Diagram
```typescript
interface VoiceInterface {
  // Speech recognition
  transcribeSpeech(audioBlob: Blob): Promise<string>;
  
  // Process spoken commands
  processVoiceCommand(transcript: string): VoiceActionResult;
  
  // Text-to-speech feedback
  speakFeedback(message: string): void;
}

interface VoiceActionResult {
  success: boolean;
  action: 'create_object' | 'connect_objects' | 'modify_property' | 'navigate';
  parameters: Record<string, any>;
  feedback: string; // What to say back to user
}

// Example voice commands:
// "Add a web application called frontend"
// "Connect frontend to user service"
// "Make the database external"
// "Show me the container diagram"

### 6.5 Extensibility Framework

#### 6.5.1 Plugin System
```typescript
interface Plugin {
  id: string;
  name: string;
  version: string;
  description: string;
  
  // Plugin capabilities
  features: PluginFeature[];
  
  // Lifecycle hooks
  onLoad?(): Promise<void>;
  onUnload?(): Promise<void>;
  
  // Configuration
  configSchema?: ConfigSchema;
  defaultConfig?: Record<string, any>;
}

type PluginFeature =
  | 'custom_node_type'
  | 'custom_connection_style'
  | 'import_format'
  | 'export_format'
  | 'validation_rule'
  | 'analysis_tool'
  | 'ui_component'
  | 'api_endpoint';

interface PluginRegistry {
  register(plugin: Plugin): void;
  unregister(pluginId: string): void;
  getPlugin(pluginId: string): Plugin | undefined;
  listPlugins(): Plugin[];
  
  // Feature discovery
  getPluginsByFeature(feature: PluginFeature): Plugin[];
}
```

#### 6.5.2 Custom Node Types
```typescript
interface CustomNodeType {
  id: string;
  name: string;
  category: string;
  
  // Visual properties
  icon: string; // SVG or emoji
  defaultColor: string;
  shape: 'rectangle' | 'circle' | 'diamond' | 'custom';
  
  // Properties schema
  properties: PropertySchema[];
  
  // Validation rules
  validationRules: ValidationRule[];
  
  // Connection rules
  allowedConnections: ConnectionRule[];
}

interface PropertySchema {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'enum' | 'object';
  required: boolean;
  defaultValue?: any;
  options?: string[]; // For enum type
  validation?: string; // Regex pattern
}

interface ConnectionRule {
  sourceTypes: ObjectType[];
  targetTypes: ObjectType[];
  maxConnections?: number;
  required?: boolean;
}
```

#### 6.5.3 Theme Customization
```typescript
interface Theme {
  id: string;
  name: string;
  author: string;
  
  // Color palette
  colors: {
    background: string;
    grid: string;
    text: string;
    
    // Object type colors
    actor: string;
    system: string;
    container: string;
    component: string;
    store: string;
    
    // Connection colors
    sync: string;
    async: string;
    database: string;
    
    // Status colors
    live: string;
    future: string;
    deprecated: string;
    removed: string;
  };
  
  // Typography
  fontFamily: string;
  fontSize: {
    small: number;
    medium: number;
    large: number;
  };
  
  // Spacing
  spacing: {
    nodePadding: number;
    connectionGap: number;
    gridSize: number;
  };
}
```

#### 6.5.4 Integration Framework
```typescript
interface Integration {
  id: string;
  name: string;
  type: IntegrationType;
  
  // Configuration
  configSchema: ConfigSchema;
  
  // Capabilities
  capabilities: IntegrationCapability[];
  
  // Methods
  connect(config: any): Promise<boolean>;
  disconnect(): Promise<void>;
  syncData(direction: 'push' | 'pull' | 'both'): Promise<SyncResult>;
}

type IntegrationType =
  | 'version_control' // Git, SVN
  | 'project_management' // Jira, Linear
  | 'monitoring' // Datadog, New Relic
  | 'infrastructure' // Terraform, CloudFormation
  | 'ci_cd' // GitHub Actions, Jenkins
  | 'documentation' // Confluence, Notion
  | 'custom_api';

type IntegrationCapability =
  | 'import_diagrams'
  | 'export_diagrams'
  | 'sync_metadata'
  | 'real_time_updates'
  | 'webhook_triggers';

interface SyncResult {
  success: boolean;
  itemsSynced: number;
  errors: SyncError[];
  warnings: SyncWarning[];
}
```

---

*Document Version: 1.1*
*Last Updated: February 4, 2026*
