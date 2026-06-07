# Detailed UI Components & Widgets

## 1. CORE UI COMPONENTS

### 1.1 Layout Components

#### AppShell
Main application wrapper that provides the overall structure.

```svelte
<AppShell>
  <TopBar slot="header" />
  <SidePanel slot="left" />
  <main slot="content">
    <slot />
  </main>
  <PropertiesPanel slot="right" />
  <StatusBar slot="footer" />
</AppShell>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| sidebarOpen | boolean | true | Left sidebar visibility |
| sidebarWidth | number | 280 | Left sidebar width in px |
| propertiesOpen | boolean | true | Right panel visibility |
| propertiesWidth | number | 320 | Right panel width in px |
| statusBarVisible | boolean | true | Bottom status bar |

**CSS Variables:**
```css
--app-shell-header-height: 56px;
--app-shell-sidebar-width: 280px;
--app-shell-properties-width: 320px;
--app-shell-statusbar-height: 28px;
```

---

#### TopBar
Global navigation header.

```svelte
<TopBar>
  <Logo slot="start" />
  <WorkspaceSwitcher slot="start" />
  <ProjectSwitcher slot="start" />
  <Breadcrumb slot="center" />
  <GlobalSearch slot="center" />
  <NotificationBell slot="end" />
  <UserMenu slot="end" />
</TopBar>
```

**Sections:**
1. **Start**: Logo, workspace/project navigation
2. **Center**: Breadcrumb, search
3. **End**: Notifications, user menu

**States:**
- Default: Full navigation
- Editor mode: Minimized with back button
- Share view: Logo only

---

#### SidePanel
Collapsible left sidebar with tabbed content.

```svelte
<SidePanel
  open={sidePanelOpen}
  activeTab={activeTab}
  on:tabChange={handleTabChange}
>
  <Tab id="diagrams" icon="diagram" label="Diagrams">
    <DiagramTree />
  </Tab>
  <Tab id="model" icon="tree" label="Model">
    <ObjectTree />
  </Tab>
  <Tab id="flows" icon="flow" label="Flows">
    <FlowList />
  </Tab>
  <Tab id="tags" icon="tag" label="Tags">
    <TagPanel />
  </Tab>
</SidePanel>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | boolean | true | Panel visibility |
| width | number | 280 | Panel width |
| minWidth | number | 200 | Minimum width |
| maxWidth | number | 400 | Maximum width |
| resizable | boolean | true | Allow resize |
| activeTab | string | 'diagrams' | Active tab ID |

---

#### PropertiesPanel
Right sidebar for object/selection properties.

```svelte
<PropertiesPanel
  selection={selectedObjects}
  on:change={handlePropertyChange}
>
  <!-- Content varies by selection -->
</PropertiesPanel>
```

**Content by Selection:**
| Selection | Content |
|-----------|---------|
| None | "Select an element" placeholder |
| Single object | Full property editor |
| Multiple objects | Bulk edit fields |
| Connection | Connection editor |
| Diagram (background) | Diagram settings |

---

### 1.2 Navigation Components

#### Breadcrumb
Hierarchical path display with navigation.

```svelte
<Breadcrumb
  items={breadcrumbItems}
  maxVisible={4}
  on:navigate={handleNavigate}
/>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| items | BreadcrumbItem[] | [] | Path items |
| maxVisible | number | 4 | Max items before truncation |
| separator | string | '/' | Separator character |
| showHome | boolean | true | Show home icon |

**BreadcrumbItem Interface:**
```typescript
interface BreadcrumbItem {
  id: string;
  label: string;
  type: 'workspace' | 'project' | 'domain' | 'diagram' | 'object';
  href?: string;
  icon?: string;
}
```

**Behavior:**
- Click item to navigate
- Truncated items in dropdown menu
- Tooltip shows full path

---

#### CommandPalette
Quick command and search interface (⌘K).

```svelte
<CommandPalette
  open={paletteOpen}
  on:close={() => paletteOpen = false}
  on:select={handleCommand}
/>
```

**Sections:**
1. **Recent**: Recently accessed items
2. **Search Results**: Matching objects
3. **Commands**: Available actions
4. **Navigation**: Jump to pages

**Keyboard Navigation:**
| Key | Action |
|-----|--------|
| ↑/↓ | Navigate items |
| Enter | Select item |
| Tab | Switch section |
| Escape | Close |
| ⌘K | Toggle open |

---

#### TreeView
Hierarchical list with expand/collapse.

```svelte
<TreeView
  items={treeItems}
  selected={selectedId}
  expanded={expandedIds}
  on:select={handleSelect}
  on:expand={handleExpand}
  on:contextmenu={handleContextMenu}
>
  <svelte:fragment slot="item" let:item>
    <TreeItem {item} />
  </svelte:fragment>
</TreeView>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| items | TreeNode[] | [] | Tree data |
| selected | string | null | Selected item ID |
| expanded | Set<string> | new Set() | Expanded IDs |
| multiSelect | boolean | false | Allow multi-select |
| draggable | boolean | false | Allow drag-drop |
| showIcons | boolean | true | Show item icons |

---

### 1.3 Form Components

#### TextInput
Single-line text input with validation.

```svelte
<TextInput
  label="Name"
  bind:value={name}
  placeholder="Enter name..."
  required
  maxLength={100}
  error={errors.name}
/>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| label | string | '' | Field label |
| value | string | '' | Input value |
| placeholder | string | '' | Placeholder text |
| type | string | 'text' | Input type |
| required | boolean | false | Required field |
| disabled | boolean | false | Disabled state |
| readonly | boolean | false | Read-only state |
| maxLength | number | null | Max characters |
| pattern | string | null | Regex pattern |
| error | string | null | Error message |
| hint | string | null | Help text |

**States:**
- Default
- Focused
- Error
- Disabled
- Read-only

---

#### TextArea
Multi-line text input.

```svelte
<TextArea
  label="Description"
  bind:value={description}
  rows={4}
  maxLength={2000}
  markdown
/>
```

**Additional Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| rows | number | 3 | Visible rows |
| autoResize | boolean | false | Auto-grow |
| maxRows | number | 10 | Max rows when auto |
| markdown | boolean | false | Show preview toggle |

---

#### Select
Dropdown selection.

```svelte
<Select
  label="Status"
  bind:value={status}
  options={statusOptions}
  placeholder="Select status..."
/>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| label | string | '' | Field label |
| value | any | null | Selected value |
| options | Option[] | [] | Available options |
| placeholder | string | '' | Placeholder text |
| searchable | boolean | false | Enable search |
| clearable | boolean | false | Allow clear |
| disabled | boolean | false | Disabled state |
| error | string | null | Error message |

**Option Interface:**
```typescript
interface Option {
  value: any;
  label: string;
  icon?: string;
  disabled?: boolean;
  group?: string;
}
```

---

#### MultiSelect
Multiple selection with tags.

```svelte
<MultiSelect
  label="Technologies"
  bind:value={technologies}
  options={techOptions}
  max={10}
/>
```

**Additional Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| max | number | null | Max selections |
| showSelected | boolean | true | Show as tags |
| createNew | boolean | false | Allow new items |

---

#### Checkbox
Boolean checkbox input.

```svelte
<Checkbox
  bind:checked={isExternal}
  label="External system"
/>
```

---

#### Toggle
On/off switch.

```svelte
<Toggle
  bind:checked={enabled}
  label="Enable feature"
  labelPosition="right"
/>
```

---

#### ColorPicker
Color selection.

```svelte
<ColorPicker
  bind:value={color}
  presets={colorPresets}
  showInput
/>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | string | '#000000' | Color value (hex) |
| presets | string[] | [] | Preset colors |
| showInput | boolean | true | Show hex input |
| showAlpha | boolean | false | Allow alpha |

---

#### IconPicker
Icon selection from library.

```svelte
<IconPicker
  bind:value={icon}
  categories={['technology', 'general', 'arrows']}
/>
```

**Features:**
- Category filter
- Search by name
- Recently used
- Custom upload (Pro)

---

### 1.4 Display Components

#### Avatar
User or entity avatar.

```svelte
<Avatar
  src={user.avatarUrl}
  name={user.name}
  size="md"
/>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| src | string | null | Image URL |
| name | string | '' | Fallback initials |
| size | 'xs'|'sm'|'md'|'lg'|'xl' | 'md' | Avatar size |
| shape | 'circle'|'square' | 'circle' | Shape |
| status | 'online'|'offline'|'away' | null | Status indicator |

**Sizes:**
| Size | Pixels |
|------|--------|
| xs | 24px |
| sm | 32px |
| md | 40px |
| lg | 48px |
| xl | 64px |

---

#### AvatarGroup
Stack of avatars with overflow.

```svelte
<AvatarGroup
  users={activeUsers}
  max={5}
  size="sm"
/>
```

---

#### Badge
Status or count indicator.

```svelte
<Badge variant="success">Live</Badge>
<Badge variant="warning" dot>3</Badge>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | 'default'|'success'|'warning'|'error'|'info' | 'default' | Color variant |
| size | 'sm'|'md'|'lg' | 'md' | Badge size |
| dot | boolean | false | Show as dot only |
| pulse | boolean | false | Pulse animation |

---

#### Tag
Label tag with optional remove.

```svelte
<Tag
  color="#3B82F6"
  removable
  on:remove={handleRemove}
>
  Frontend
</Tag>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| color | string | '#6B7280' | Tag color |
| removable | boolean | false | Show remove button |
| size | 'sm'|'md' | 'md' | Tag size |
| variant | 'solid'|'outline' | 'solid' | Style variant |

---

#### EmptyState
Placeholder for empty content.

```svelte
<EmptyState
  icon="folder"
  title="No diagrams yet"
  description="Create your first diagram to get started."
>
  <Button on:click={createDiagram}>Create Diagram</Button>
</EmptyState>
```

---

#### Skeleton
Loading placeholder.

```svelte
<Skeleton width="100%" height="40px" />
<Skeleton variant="circle" size="48px" />
<Skeleton variant="text" lines={3} />
```

---

### 1.5 Feedback Components

#### Modal
Dialog overlay.

```svelte
<Modal
  open={modalOpen}
  title="Create Project"
  on:close={() => modalOpen = false}
>
  <svelte:fragment slot="body">
    <!-- Content -->
  </svelte:fragment>
  <svelte:fragment slot="footer">
    <Button variant="ghost" on:click={cancel}>Cancel</Button>
    <Button variant="primary" on:click={save}>Create</Button>
  </svelte:fragment>
</Modal>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | boolean | false | Modal visibility |
| title | string | '' | Modal title |
| size | 'sm'|'md'|'lg'|'xl'|'full' | 'md' | Modal size |
| closable | boolean | true | Show close button |
| closeOnOverlay | boolean | true | Close on backdrop click |
| closeOnEscape | boolean | true | Close on Escape key |

**Sizes:**
| Size | Width |
|------|-------|
| sm | 400px |
| md | 500px |
| lg | 700px |
| xl | 900px |
| full | 100% - 40px |

---

#### Drawer
Slide-in side panel.

```svelte
<Drawer
  open={drawerOpen}
  position="right"
  title="Object Details"
  on:close={() => drawerOpen = false}
>
  <!-- Content -->
</Drawer>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| position | 'left'|'right'|'top'|'bottom' | 'right' | Slide direction |
| size | number|string | 400 | Drawer size |

---

#### Toast
Notification message.

```svelte
// Usage via store
import { toast } from '$lib/stores/toast';

toast.success('Project created successfully');
toast.error('Failed to save changes');
toast.info('New version available');
toast.warning('Unsaved changes');
```

**Toast Options:**
```typescript
interface ToastOptions {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number; // ms, default 5000
  action?: {
    label: string;
    onClick: () => void;
  };
  dismissible?: boolean;
}
```

---

#### Tooltip
Hover information.

```svelte
<Tooltip content="Edit object properties">
  <Button icon="edit" />
</Tooltip>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| content | string | '' | Tooltip text |
| position | 'top'|'right'|'bottom'|'left' | 'top' | Position |
| delay | number | 200 | Show delay (ms) |
| maxWidth | number | 200 | Max width (px) |

---

#### ContextMenu
Right-click menu.

```svelte
<ContextMenu
  items={menuItems}
  on:select={handleSelect}
/>
```

**MenuItem Interface:**
```typescript
interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  shortcut?: string;
  disabled?: boolean;
  danger?: boolean;
  separator?: boolean;
  children?: MenuItem[];
}
```

---

#### ConfirmDialog
Confirmation modal.

```svelte
<ConfirmDialog
  open={confirmOpen}
  title="Delete Object"
  message="Are you sure you want to delete this object? This action cannot be undone."
  confirmLabel="Delete"
  confirmVariant="danger"
  on:confirm={handleDelete}
  on:cancel={() => confirmOpen = false}
/>
```

---

### 1.6 Button Components

#### Button
Standard button with variants.

```svelte
<Button
  variant="primary"
  size="md"
  on:click={handleClick}
>
  Save Changes
</Button>

<Button variant="ghost" icon="plus">
  Add Object
</Button>

<Button variant="danger" loading={isDeleting}>
  Delete
</Button>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | 'primary'|'secondary'|'ghost'|'danger'|'link' | 'secondary' | Style variant |
| size | 'xs'|'sm'|'md'|'lg' | 'md' | Button size |
| icon | string | null | Icon name |
| iconPosition | 'left'|'right' | 'left' | Icon position |
| loading | boolean | false | Loading state |
| disabled | boolean | false | Disabled state |
| fullWidth | boolean | false | Full width |
| type | 'button'|'submit'|'reset' | 'button' | Button type |

**Variants Visual:**
| Variant | Background | Text | Border |
|---------|------------|------|--------|
| primary | Blue | White | None |
| secondary | Gray light | Gray dark | Gray |
| ghost | Transparent | Gray | None |
| danger | Red | White | None |
| link | Transparent | Blue | None |

---

#### IconButton
Icon-only button.

```svelte
<IconButton
  icon="trash"
  label="Delete"
  variant="ghost"
  on:click={handleDelete}
/>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| icon | string | required | Icon name |
| label | string | required | Accessibility label |
| size | 'sm'|'md'|'lg' | 'md' | Button size |
| variant | same as Button | 'ghost' | Style variant |

---

#### ButtonGroup
Grouped buttons.

```svelte
<ButtonGroup>
  <Button active={view === 'list'} on:click={() => view = 'list'}>
    List
  </Button>
  <Button active={view === 'grid'} on:click={() => view = 'grid'}>
    Grid
  </Button>
</ButtonGroup>
```

---

## 2. CANVAS COMPONENTS (SvelteFlow)

### 2.1 Node Components

#### BaseNode
Base component for all node types.

```svelte
<script lang="ts">
  import { Handle, Position, type NodeProps } from '@xyflow/svelte';

  let { id, data, selected }: NodeProps = $props();
</script>

<div
  class="node"
  class:selected
  style="--node-color: {data.color}"
>
  <Handle type="target" position={Position.Top} />

  <div class="node-icon">
    <Icon name={data.icon} />
  </div>

  <div class="node-content">
    <div class="node-name">{data.name}</div>
    {#if data.description}
      <div class="node-description">{data.description}</div>
    {/if}
  </div>

  <Handle type="source" position={Position.Bottom} />
</div>
```

---

#### ActorNode
External user/system node.

```svelte
<ActorNode
  data={{
    name: "Customer",
    description: "End user of the platform",
    subtype: "person",
    icon: "user"
  }}
/>
```

**Visual Specifications:**
- Shape: Rounded rectangle (border-radius: 8px)
- Min size: 120x80px
- Icon: Top-center, 32x32px
- Name: Center, bold
- Description: Below name, smaller, gray
- Handles: Top (target), Bottom (source)

---

#### SystemNode
Software system node (Level 1).

```svelte
<SystemNode
  data={{
    name: "E-Commerce Platform",
    description: "Main shopping system",
    isExternal: false,
    status: "live",
    technologies: ["Node.js", "React"],
    hasChildren: true,
    childCount: 5
  }}
/>
```

**Visual Specifications:**
- Shape: Rounded rectangle (border-radius: 12px)
- Min size: 200x120px
- Header: Name + expand indicator
- Body: Description, tech badges
- Footer: Status badge, child count
- Border: 2px, color by status
- Handles: 12 positions

---

#### ContainerNode
Deployable unit node (Level 2).

```svelte
<ContainerNode
  data={{
    name: "API Gateway",
    description: "REST API for mobile and web clients",
    containerType: "api",
    technologies: ["Node.js", "Express"],
    status: "live"
  }}
/>
```

**Visual Specifications:**
- Shape: Rectangle with container type icon
- Container type icon in top-left corner
- Technology badges in footer
- Same handle structure as SystemNode

---

#### ComponentNode
Internal component node (Level 3).

```svelte
<ComponentNode
  data={{
    name: "AuthController",
    description: "Handles authentication",
    componentType: "controller",
    technologies: ["TypeScript"]
  }}
/>
```

**Visual Specifications:**
- Shape: Rectangle (border-radius: 4px)
- Smaller than Container
- Component type icon
- Simpler design

---

#### GroupNode
Visual grouping container.

```svelte
<GroupNode
  data={{
    name: "Authentication",
    color: "#E5E7EB",
    style: "dashed"
  }}
/>
```

**Visual Specifications:**
- Shape: Rectangle with dashed border
- Label at top-left
- Semi-transparent background
- Contains other nodes (parent-child in SvelteFlow)

---

#### StoreNode
Database/storage node.

```svelte
<StoreNode
  data={{
    name: "User Database",
    storeType: "relational_db",
    technology: "PostgreSQL"
  }}
/>
```

**Visual Specifications:**
- Shape: Cylinder (database shape)
- Or rectangle with database icon
- Technology prominently displayed

---

### 2.2 Edge Components

#### ConnectionEdge
Standard connection between nodes.

```svelte
<script lang="ts">
  import { BaseEdge, EdgeLabelRenderer, type EdgeProps } from '@xyflow/svelte';

  let { id, sourceX, sourceY, targetX, targetY, data }: EdgeProps = $props();

  const [edgePath, labelX, labelY] = $derived(
    getBezierPath({ sourceX, sourceY, targetX, targetY })
  );
</script>

<BaseEdge {id} path={edgePath} style={edgeStyle} />

{#if data?.label}
  <EdgeLabelRenderer>
    <div
      class="edge-label"
      style="transform: translate(-50%, -50%) translate({labelX}px, {labelY}px)"
    >
      {data.label}
    </div>
  </EdgeLabelRenderer>
{/if}
```

**Edge Data:**
```typescript
interface EdgeData {
  label?: string;
  description?: string;
  direction: 'outgoing' | 'bidirectional' | 'none';
  lineStyle: 'solid' | 'dashed' | 'dotted';
  technology?: string;
  animated?: boolean;
}
```

---

#### AnimatedEdge
Edge with flow animation for active flows.

```svelte
<AnimatedEdge
  data={{
    ...edgeData,
    animated: true,
    animationSpeed: 1,
    animationColor: '#3B82F6'
  }}
/>
```

**Animation Types:**
- Dots flowing along path
- Dash animation
- Pulse effect
- Arrow movement

---

### 2.3 Canvas Controls

#### Toolbar
Diagram editing toolbar.

```svelte
<Toolbar position="top">
  <ToolbarGroup>
    <ToolbarButton icon="pointer" active={tool === 'select'} />
    <ToolbarButton icon="hand" active={tool === 'pan'} />
  </ToolbarGroup>

  <ToolbarSeparator />

  <ToolbarGroup>
    <ToolbarButton icon="actor" on:click={() => createObject('actor')} />
    <ToolbarButton icon="system" on:click={() => createObject('system')} />
    <ToolbarButton icon="container" on:click={() => createObject('container')} />
    <ToolbarButton icon="component" on:click={() => createObject('component')} />
  </ToolbarGroup>

  <ToolbarSeparator />

  <ToolbarGroup>
    <ToolbarButton icon="undo" disabled={!canUndo} on:click={undo} />
    <ToolbarButton icon="redo" disabled={!canRedo} on:click={redo} />
  </ToolbarGroup>
</Toolbar>
```

---

#### ZoomControls
Viewport zoom controls.

```svelte
<ZoomControls
  zoom={viewport.zoom}
  on:zoomIn={handleZoomIn}
  on:zoomOut={handleZoomOut}
  on:fitView={handleFitView}
/>
```

**Controls:**
- Zoom in (+)
- Zoom out (-)
- Fit to view
- Zoom percentage dropdown (50%, 75%, 100%, 150%, 200%)

---

#### Minimap
Navigation minimap.

```svelte
<Minimap
  position="bottom-right"
  width={200}
  height={150}
  nodeColor={getNodeColor}
  interactive
/>
```

---

### 2.4 Overlay Components

#### FlowOverlay
Visual overlay during flow playback.

```svelte
<FlowOverlay
  flow={activeFlow}
  currentStep={currentStepIndex}
  highlightedObjects={highlightedIds}
  highlightedConnections={highlightedConnectionIds}
/>
```

**Visual Effects:**
- Dim non-participating objects (opacity: 0.3)
- Highlight active source (blue glow)
- Highlight active target (blue glow)
- Animate active connection
- Show step description panel

---

#### PresenceCursor
Remote user cursor display.

```svelte
<PresenceCursor
  user={remoteUser}
  position={cursorPosition}
  color={userColor}
/>
```

**Visual:**
- Cursor icon
- User name label
- User's selection highlight
- Fades after 3s inactivity

---

## 3. SPECIALIZED WIDGETS

### 3.1 Object Widgets

#### ObjectCard
Summary card for an object.

```svelte
<ObjectCard
  object={modelObject}
  showTechnologies
  showStatus
  on:click={handleClick}
  on:edit={handleEdit}
/>
```

**Displays:**
- Icon and name
- Type badge
- Description (truncated)
- Technologies (tags)
- Status indicator
- Quick actions (edit, delete, view)

---

#### ObjectTree
Hierarchical object browser.

```svelte
<ObjectTree
  objects={modelObjects}
  selectedId={selectedObjectId}
  expandedIds={expandedObjectIds}
  on:select={handleSelect}
  on:drill={handleDrill}
  on:contextmenu={handleContextMenu}
/>
```

**Features:**
- Expand/collapse hierarchy
- Drag-drop reorder
- Context menu
- Search filter
- Type filter

---

#### PropertiesForm
Object property editor.

```svelte
<PropertiesForm
  object={selectedObject}
  on:change={handlePropertyChange}
/>
```

**Sections:**
1. **Basic Info**: Name, descriptions, icon
2. **Classification**: Type, status, external
3. **Organization**: Domain, owner, tags
4. **Technology**: Tech stack
5. **Links**: External URLs
6. **Metadata**: Custom fields

---

### 3.2 Flow Widgets

#### FlowList
List of flows in project.

```svelte
<FlowList
  flows={projectFlows}
  activeFlowId={activeFlowId}
  on:select={handleSelect}
  on:play={handlePlay}
  on:edit={handleEdit}
  on:delete={handleDelete}
/>
```

---

#### FlowEditor
Flow step editor.

```svelte
<FlowEditor
  flow={editingFlow}
  on:save={handleSave}
  on:cancel={handleCancel}
/>
```

**Features:**
- Step timeline (drag to reorder)
- Step type selector
- Step property editor
- Preview button
- Validation errors

---

#### FlowPlayer
Flow playback controls.

```svelte
<FlowPlayer
  flow={activeFlow}
  on:stepChange={handleStepChange}
  on:complete={handleComplete}
  on:exit={handleExit}
/>
```

**Controls:**
- Play/Pause button
- Previous/Next step buttons
- Progress bar (clickable)
- Speed selector (0.5x, 1x, 2x)
- Step counter (3/12)
- Exit button

---

#### FlowTimeline
Step timeline visualization.

```svelte
<FlowTimeline
  steps={flow.steps}
  currentStepIndex={currentIndex}
  on:jumpToStep={handleJump}
/>
```

**Visual:**
- Vertical timeline
- Step icons by type
- Step labels
- Current step highlight
- Clickable steps

---

### 3.3 Tag Widgets

#### TagManager
Full tag management panel.

```svelte
<TagManager
  tagGroups={projectTagGroups}
  on:createGroup={handleCreateGroup}
  on:createTag={handleCreateTag}
  on:editTag={handleEditTag}
  on:deleteTag={handleDeleteTag}
/>
```

---

#### TagPicker
Tag selection dropdown.

```svelte
<TagPicker
  selectedTags={objectTags}
  availableTags={allTags}
  on:change={handleTagChange}
/>
```

**Features:**
- Group-organized display
- Search/filter
- Create new tag inline
- Color preview

---

#### TagFilter
Filter diagram by tags.

```svelte
<TagFilter
  tagGroups={tagGroups}
  activeFilters={activeTagFilters}
  on:change={handleFilterChange}
/>
```

---

### 3.4 Version Widgets

#### VersionTimeline
Version history timeline.

```svelte
<VersionTimeline
  versions={projectVersions}
  currentVersionId={currentVersionId}
  on:select={handleSelect}
  on:restore={handleRestore}
  on:compare={handleCompare}
/>
```

**Visual:**
- Vertical timeline
- Version cards with:
  - Name
  - Date
  - Author avatar
  - Description preview
- Current version indicator
- Actions: View, Restore, Compare

---

#### VersionCompare
Side-by-side version comparison.

```svelte
<VersionCompare
  versionA={selectedVersionA}
  versionB={selectedVersionB}
/>
```

**Features:**
- Split view with both diagrams
- Diff highlighting:
  - Added (green)
  - Removed (red)
  - Modified (yellow)
- Change list panel
- Switch between diagrams

---

#### DraftManager
Draft/branch management.

```svelte
<DraftManager
  drafts={projectDrafts}
  currentDraftId={currentDraftId}
  on:create={handleCreate}
  on:switch={handleSwitch}
  on:merge={handleMerge}
  on:discard={handleDiscard}
/>
```

---

### 3.5 Comment Widgets

#### CommentThread
Comment with replies.

```svelte
<CommentThread
  comment={comment}
  on:reply={handleReply}
  on:resolve={handleResolve}
  on:delete={handleDelete}
/>
```

**Display:**
- Author avatar and name
- Timestamp
- Comment type icon
- Comment content (markdown)
- Reply input
- Nested replies (indented)
- Resolve button

---

#### CommentEditor
New comment form.

```svelte
<CommentEditor
  objectId={targetObjectId}
  on:submit={handleSubmit}
  on:cancel={handleCancel}
/>
```

**Fields:**
- Comment type selector
- Rich text input
- @mention autocomplete
- Submit/Cancel buttons

---

### 3.6 Share Widgets

#### ShareDialog
Sharing options dialog.

```svelte
<ShareDialog
  open={shareDialogOpen}
  project={currentProject}
  diagram={currentDiagram}
  on:close={() => shareDialogOpen = false}
/>
```

**Tabs:**
1. **Share Link**: Generate shareable URL
2. **Embed**: Get embed code
3. **Manage Links**: View/revoke existing

---

#### EmbedCode
Embed code generator.

```svelte
<EmbedCode
  diagramId={diagramId}
  options={embedOptions}
/>
```

**Options:**
- Width/Height
- Theme (light/dark/auto)
- Interactive vs static
- Show toolbar

**Output:**
```html
<iframe
  src="https://app.example.com/embed/abc123"
  width="800"
  height="600"
  frameborder="0"
  allowfullscreen
></iframe>
```

---

### 3.7 Export Widgets

#### ExportDialog
Export options dialog.

```svelte
<ExportDialog
  open={exportDialogOpen}
  project={currentProject}
  on:export={handleExport}
  on:close={() => exportDialogOpen = false}
/>
```

**Sections:**
1. **Format Selection**: PNG, SVG, PDF, JSON, etc.
2. **Scope**: Current diagram, all diagrams, selection
3. **Options**: Theme, scale, metadata inclusion
4. **Preview**: Visual preview
5. **Export Button**

---

### 3.8 Search Widgets

#### GlobalSearch
Header search component.

```svelte
<GlobalSearch
  on:select={handleSelect}
  on:openPalette={handleOpenPalette}
/>
```

**Features:**
- Search input with icon
- ⌘K hint
- Quick results dropdown
- "See all results" link

---

#### SearchResults
Full search results page/panel.

```svelte
<SearchResults
  query={searchQuery}
  results={searchResults}
  on:select={handleSelect}
/>
```

**Grouping:**
- Objects (by type)
- Diagrams
- Flows
- Comments

---

### 3.9 Notification Widgets

#### NotificationBell
Header notification icon.

```svelte
<NotificationBell
  unreadCount={unreadNotifications}
  on:click={openNotifications}
/>
```

---

#### NotificationList
Notification dropdown/page.

```svelte
<NotificationList
  notifications={userNotifications}
  on:click={handleNotificationClick}
  on:markRead={handleMarkRead}
  on:markAllRead={handleMarkAllRead}
/>
```

**Notification Types:**
- Comment mention
- Comment reply
- Workspace invite
- Version created
- Share link accessed

---

### 3.10 Presence Widgets

#### PresenceIndicator
Active users display.

```svelte
<PresenceIndicator
  users={activeUsers}
  maxVisible={5}
  on:follow={handleFollow}
/>
```

**Display:**
- Avatar stack
- "+N" overflow
- Click for full list
- "Follow" to sync view
