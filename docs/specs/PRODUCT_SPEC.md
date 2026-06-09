# Architecture Diagramming Tool - Product Specification

## Product Vision

A collaborative, browser-based software architecture diagramming and modeling tool built with Svelte + SvelteFlow. Enables teams to create, visualize, and document system architectures using the C4 model methodology.

---

# 1. FEATURE LIST (Production-Ready)

## 1.1 Core Modeling

### 1.1.1 C4 Model Support
- [ ] Level 1: System Context diagrams
- [ ] Level 2: Container diagrams
- [ ] Level 3: Component diagrams
- [ ] Level 4: Code-level diagrams (optional)
- [ ] Hierarchical object nesting
- [ ] Cross-level navigation (drill-down/up)

### 1.1.2 Model Objects
- [ ] **Actors** - External users/systems
- [ ] **Systems** - Top-level software systems
- [ ] **Containers** - Deployable units (apps, databases, services)
- [ ] **Components** - Internal modules/classes
- [ ] **Groups** - Visual grouping without hierarchy
- [ ] **Stores** - Data stores (databases, caches, queues)

### 1.1.3 Object Properties
- [ ] Unique ID (auto-generated)
- [ ] Name (required, unique within scope)
- [ ] Display description (short, shown on diagram)
- [ ] Detailed description (markdown supported)
- [ ] Icon (from library or custom upload)
- [ ] Type classification (internal/external)
- [ ] Status (Live, Future, Deprecated, Removed)
- [ ] Technology stack (multiple selections)
- [ ] Owner (team/person assignment)
- [ ] Custom metadata fields
- [ ] External links (docs, repos, URLs)

### 1.1.4 Connections/Relationships
- [ ] Source and target objects
- [ ] Connection label/description
- [ ] Direction (unidirectional, bidirectional, none)
- [ ] Line style (solid, dashed, dotted)
- [ ] Line path (curved, straight, orthogonal)
- [ ] Technology/protocol label
- [ ] "Via" property (for message brokers)
- [ ] Connection metadata

## 1.2 Diagramming

### 1.2.1 Canvas Operations
- [ ] Infinite canvas with pan/zoom
- [ ] Minimap navigation
- [ ] Zoom to fit
- [ ] Zoom to selection
- [ ] Grid snapping (optional)
- [ ] Alignment guides
- [ ] Multi-select (box select, Ctrl+click)
- [ ] Copy/paste objects
- [ ] Duplicate objects
- [ ] Undo/redo (unlimited history)
- [ ] Keyboard shortcuts

### 1.2.2 Object Manipulation
- [ ] Drag to reposition
- [ ] Resize (where applicable)
- [ ] Rotate (optional)
- [ ] Lock position
- [ ] Bring to front/back (z-index)
- [ ] Group/ungroup
- [ ] Align (left, center, right, top, middle, bottom)
- [ ] Distribute (horizontal, vertical)

### 1.2.3 Connection Manipulation
- [ ] Click-to-connect from handles
- [ ] Drag-to-connect
- [ ] Reconnect existing edges
- [ ] Multiple connection points per object
- [ ] Connection waypoints/bendpoints
- [ ] Auto-routing (avoid overlaps)

### 1.2.4 Visual Customization
- [ ] Object colors (fill, border)
- [ ] Connection colors
- [ ] Font size and style
- [ ] Custom icons
- [ ] Themes (light/dark)
- [ ] Custom color palettes

## 1.3 Diagrams & Views

### 1.3.1 Diagram Management
- [ ] Create new diagram
- [ ] Rename diagram
- [ ] Duplicate diagram
- [ ] Delete diagram
- [ ] Diagram description
- [ ] Diagram thumbnail preview
- [ ] Diagram grouping/folders

### 1.3.2 View Types
- [ ] Context diagram (Level 1)
- [ ] Container diagram (Level 2)
- [ ] Component diagram (Level 3)
- [ ] Deployment diagram
- [ ] Dynamic/flow diagram
- [ ] Custom diagram

### 1.3.3 Navigation
- [ ] Drill-down into objects
- [ ] Drill-up to parent level
- [ ] Breadcrumb navigation
- [ ] Object search with jump-to
- [ ] Recent diagrams
- [ ] Favorites/bookmarks

## 1.4 Flows (Sequence Visualization)

### 1.4.1 Flow Management
- [ ] Create flow
- [ ] Name and describe flow
- [ ] Assign flow to diagram
- [ ] Flow categories/tags
- [ ] Flow versioning

### 1.4.2 Flow Steps
- [ ] **Introduction** - Scene setting
- [ ] **Message** - Object-to-object communication
- [ ] **Process** - Single object action
- [ ] **Alternate Path** - Conditional branching (OR)
- [ ] **Parallel Path** - Concurrent execution (AND)
- [ ] **Sub-flow Reference** - Link to another flow
- [ ] **Information** - Contextual notes
- [ ] **Conclusion** - Summary step

### 1.4.3 Flow Playback
- [ ] Step-by-step navigation
- [ ] Auto-play with timing
- [ ] Play/pause controls
- [ ] Progress indicator
- [ ] Highlight active objects
- [ ] Animate connections
- [ ] Show step descriptions

## 1.5 Organization & Metadata

### 1.5.1 Domains
- [ ] Create domain
- [ ] Nested domains
- [ ] Domain descriptions
- [ ] Domain ownership
- [ ] Move objects between domains

### 1.5.2 Tags
- [ ] Create tag groups
- [ ] Create tags within groups
- [ ] Tag colors
- [ ] Apply tags to objects
- [ ] Filter by tags
- [ ] Tag-based views
- [ ] Pin tags during flows

### 1.5.3 Technology Catalog
- [ ] Pre-populated tech database
- [ ] Technology icons
- [ ] Technology descriptions
- [ ] Documentation links
- [ ] Custom technology entries
- [ ] Technology search

### 1.5.4 Teams & Ownership
- [ ] Create teams
- [ ] Assign team ownership to objects
- [ ] Filter by ownership
- [ ] Ownership reports

## 1.6 Collaboration

### 1.6.1 Real-time Collaboration
- [ ] Multiple simultaneous editors
- [ ] Cursor presence (see others)
- [ ] Selection presence
- [ ] Real-time sync
- [ ] Conflict resolution
- [ ] Offline support with sync

### 1.6.2 Comments
- [ ] Add comments to objects
- [ ] Add comments to diagrams
- [ ] Comment types (question, issue, idea)
- [ ] @mention users
- [ ] Comment threads/replies
- [ ] Resolve comments
- [ ] Comment notifications

### 1.6.3 Sharing
- [ ] Public share links
- [ ] Password-protected links
- [ ] SSO-protected links
- [ ] Expiring links
- [ ] Embed code (iframe)
- [ ] Share specific diagram state
- [ ] Share specific version

## 1.7 Version Control

### 1.7.1 Versioning
- [ ] Create named version
- [ ] Version description
- [ ] Version timeline view
- [ ] Compare versions (diff)
- [ ] Restore/revert to version
- [ ] Branch from version

### 1.7.2 Drafts & Branches
- [ ] Create draft/branch
- [ ] Edit draft in isolation
- [ ] Preview draft changes
- [ ] Merge draft to main
- [ ] Discard draft
- [ ] Draft review workflow

### 1.7.3 Change History
- [ ] Object change history
- [ ] Diagram change history
- [ ] Who changed what
- [ ] When changes occurred
- [ ] Change audit log

## 1.8 Export & Import

### 1.8.1 Export Formats
- [ ] PNG (light/dark theme)
- [ ] SVG (vector)
- [ ] PDF (single/multi-page)
- [ ] JSON (full model)
- [ ] CSV (objects/connections)
- [ ] Markdown documentation
- [ ] HTML (interactive)
- [ ] PlantUML
- [ ] Mermaid
- [ ] Structurizr DSL

### 1.8.2 Export Options
- [ ] Export scope (landscape/domain/diagram/object)
- [ ] Theme selection
- [ ] Resolution/quality
- [ ] Include metadata
- [ ] Include flows
- [ ] Batch export

### 1.8.3 Import
- [ ] JSON import
- [ ] CSV import
- [ ] Structurizr DSL import
- [ ] PlantUML import
- [ ] Image import (background)
- [ ] Merge vs replace options

## 1.9 Search & Filter

### 1.9.1 Global Search
- [ ] Search objects by name
- [ ] Search by description
- [ ] Search by technology
- [ ] Search by tag
- [ ] Search by owner
- [ ] Search in comments
- [ ] Recent searches

### 1.9.2 Filtering
- [ ] Filter by object type
- [ ] Filter by status
- [ ] Filter by tag
- [ ] Filter by owner
- [ ] Filter by technology
- [ ] Filter by domain
- [ ] Combined filters
- [ ] Save filter presets

## 1.10 User Management

### 1.10.1 Authentication
- [ ] Email/password signup
- [ ] Email verification
- [ ] Password reset
- [ ] OAuth (Google, GitHub, Microsoft)
- [ ] SSO/SAML (enterprise)
- [ ] 2FA/MFA

### 1.10.2 User Profile
- [ ] Profile picture
- [ ] Display name
- [ ] Email preferences
- [ ] Notification settings
- [ ] Theme preference
- [ ] Keyboard shortcut customization

### 1.10.3 Roles & Permissions
- [ ] Owner role
- [ ] Admin role
- [ ] Editor role
- [ ] Viewer role
- [ ] Custom roles
- [ ] Object-level permissions
- [ ] Diagram-level permissions

## 1.11 Workspace Management

### 1.11.1 Workspaces/Organizations
- [ ] Create workspace
- [ ] Workspace settings
- [ ] Workspace branding
- [ ] Invite members
- [ ] Remove members
- [ ] Workspace billing

### 1.11.2 Projects/Landscapes
- [ ] Create project
- [ ] Project settings
- [ ] Project templates
- [ ] Archive project
- [ ] Delete project
- [ ] Transfer ownership

## 1.12 Integrations

### 1.12.1 API
- [ ] REST API
- [ ] GraphQL API (optional)
- [ ] API authentication
- [ ] Rate limiting
- [ ] Webhooks
- [ ] API documentation

### 1.12.2 Third-party Integrations
- [ ] Slack notifications
- [ ] Microsoft Teams
- [ ] Jira linking
- [ ] Confluence embedding
- [ ] GitHub/GitLab linking
- [ ] CI/CD pipeline integration

## 1.13 Analytics & Reporting

### 1.13.1 Usage Analytics
- [ ] Active users
- [ ] Diagram views
- [ ] Edit activity
- [ ] Popular objects
- [ ] Search analytics

### 1.13.2 Architecture Reports
- [ ] Dependency reports
- [ ] Technology inventory
- [ ] Ownership coverage
- [ ] Documentation coverage
- [ ] Change frequency

---

# 2. USER STORIES

## 2.1 Authentication & Onboarding

### US-001: User Registration
**As a** new user
**I want to** create an account
**So that** I can access the platform and save my work

**Acceptance Criteria:**
- Can register with email/password
- Can register with OAuth (Google, GitHub)
- Email verification required
- Password strength validation
- Redirect to onboarding after registration

### US-002: User Login
**As a** registered user
**I want to** log into my account
**So that** I can access my diagrams and workspaces

**Acceptance Criteria:**
- Can login with email/password
- Can login with OAuth
- "Remember me" option
- Redirect to last workspace after login
- Show error for invalid credentials

### US-003: Password Reset
**As a** user who forgot my password
**I want to** reset my password
**So that** I can regain access to my account

**Acceptance Criteria:**
- Request reset via email
- Receive reset link
- Link expires after 24 hours
- Can set new password
- Confirmation of successful reset

### US-004: User Onboarding
**As a** new user
**I want to** complete an onboarding flow
**So that** I understand how to use the platform

**Acceptance Criteria:**
- Welcome screen with product overview
- Option to create first workspace
- Option to start with template
- Interactive tutorial option
- Skip option available

### US-005: Logout
**As a** logged-in user
**I want to** securely log out
**So that** my account is protected on shared devices

**Acceptance Criteria:**
- Logout option in user menu
- Clear session data
- Redirect to landing/login page
- Confirm logout on all devices option

## 2.2 Workspace Management

### US-010: Create Workspace
**As a** user
**I want to** create a new workspace
**So that** I can organize my architecture projects

**Acceptance Criteria:**
- Enter workspace name
- Optional description
- Choose plan/tier
- Workspace created immediately
- Redirected to new workspace

### US-011: Invite Team Members
**As a** workspace admin
**I want to** invite team members
**So that** we can collaborate on diagrams

**Acceptance Criteria:**
- Invite via email
- Bulk invite option
- Set role on invite
- Invitation email sent
- Pending invites visible
- Resend/cancel invites

### US-012: Manage Member Roles
**As a** workspace admin
**I want to** manage member roles
**So that** I can control access levels

**Acceptance Criteria:**
- View all members
- Change member roles
- Remove members
- Transfer ownership
- Role changes take effect immediately

### US-013: Workspace Settings
**As a** workspace admin
**I want to** configure workspace settings
**So that** I can customize the workspace

**Acceptance Criteria:**
- Change workspace name
- Update description
- Upload logo/branding
- Configure default settings
- Delete workspace (with confirmation)

## 2.3 Project/Landscape Management

### US-020: Create Project
**As a** workspace member
**I want to** create a new project
**So that** I can start documenting an architecture

**Acceptance Criteria:**
- Enter project name
- Optional description
- Choose from blank or template
- Project created immediately
- Redirected to project

### US-021: Use Project Template
**As a** user creating a project
**I want to** start from a template
**So that** I have a structure to build upon

**Acceptance Criteria:**
- Browse template gallery
- Preview template
- Select template
- Template content copied to new project
- Can modify after creation

### US-022: Project Settings
**As a** project editor
**I want to** manage project settings
**So that** I can configure the project

**Acceptance Criteria:**
- Rename project
- Update description
- Set default diagram
- Configure tag groups
- Archive/delete project

### US-023: Browse Projects
**As a** workspace member
**I want to** browse all projects
**So that** I can find and access architectures

**Acceptance Criteria:**
- List view of projects
- Grid view option
- Sort by name/date/activity
- Filter by status
- Search projects
- Quick actions (open, duplicate, archive)

## 2.4 Modeling Objects

### US-030: Create Model Object
**As a** diagram editor
**I want to** create a new model object
**So that** I can represent a system element

**Acceptance Criteria:**
- Create via toolbar button
- Create via double-click on canvas
- Create via keyboard shortcut
- Select object type
- Object appears on canvas
- Object added to model

### US-031: Edit Object Properties
**As a** diagram editor
**I want to** edit object properties
**So that** I can document the element accurately

**Acceptance Criteria:**
- Open properties panel on select
- Edit name (required)
- Edit descriptions
- Change icon
- Set status
- Assign technologies
- Assign owner
- Add external links
- Changes auto-save

### US-032: Delete Object
**As a** diagram editor
**I want to** delete an object
**So that** I can remove elements no longer needed

**Acceptance Criteria:**
- Delete via keyboard (Del/Backspace)
- Delete via context menu
- Confirmation for objects with connections
- Object removed from all diagrams
- Connections automatically removed
- Undo available

### US-033: Move Object Between Levels
**As a** diagram editor
**I want to** move an object to a different parent
**So that** I can reorganize the hierarchy

**Acceptance Criteria:**
- Drag object to new parent
- Move via context menu
- Update breadcrumb
- Update all diagram references
- Maintain connections where valid

### US-034: Duplicate Object
**As a** diagram editor
**I want to** duplicate an object
**So that** I can quickly create similar elements

**Acceptance Criteria:**
- Duplicate via Ctrl+D
- Duplicate via context menu
- New unique ID assigned
- Name appended with "(copy)"
- Connections not duplicated
- Positioned near original

## 2.5 Connections

### US-040: Create Connection
**As a** diagram editor
**I want to** create a connection between objects
**So that** I can show relationships

**Acceptance Criteria:**
- Drag from source handle to target
- Click source, then click target
- Connection line appears
- Connection added to model
- Default label prompt

### US-041: Edit Connection Properties
**As a** diagram editor
**I want to** edit connection properties
**So that** I can document the relationship

**Acceptance Criteria:**
- Select connection to edit
- Edit label/description
- Change direction
- Change line style
- Set technology/protocol
- Add "via" intermediary

### US-042: Delete Connection
**As a** diagram editor
**I want to** delete a connection
**So that** I can remove invalid relationships

**Acceptance Criteria:**
- Select and delete
- Delete via context menu
- Confirm if labeled
- Remove from all diagrams
- Undo available

### US-043: Reconnect Edge
**As a** diagram editor
**I want to** change a connection's endpoint
**So that** I can fix incorrect relationships

**Acceptance Criteria:**
- Drag endpoint to new object
- Visual feedback during drag
- Invalid targets grayed out
- Connection updated
- All diagram references updated

## 2.6 Diagramming

### US-050: Navigate Canvas
**As a** diagram viewer
**I want to** pan and zoom the canvas
**So that** I can explore the diagram

**Acceptance Criteria:**
- Pan via mouse drag (middle click or space+drag)
- Zoom via scroll wheel
- Zoom via pinch gesture
- Zoom controls in toolbar
- Minimap for navigation
- Fit to view button

### US-051: Select Objects
**As a** diagram editor
**I want to** select objects
**So that** I can manipulate them

**Acceptance Criteria:**
- Click to select single
- Ctrl+click to add to selection
- Box select multiple
- Select all (Ctrl+A)
- Deselect (Escape or click empty)
- Selection count shown

### US-052: Arrange Objects
**As a** diagram editor
**I want to** arrange objects
**So that** the diagram is organized

**Acceptance Criteria:**
- Align left/center/right
- Align top/middle/bottom
- Distribute horizontally
- Distribute vertically
- Auto-layout option
- Snap to grid option

### US-053: Undo/Redo
**As a** diagram editor
**I want to** undo and redo changes
**So that** I can correct mistakes

**Acceptance Criteria:**
- Undo via Ctrl+Z
- Redo via Ctrl+Y or Ctrl+Shift+Z
- Undo/redo buttons in toolbar
- History preserved per session
- Works for all edit operations

### US-054: Copy/Paste Objects
**As a** diagram editor
**I want to** copy and paste objects
**So that** I can reuse elements

**Acceptance Criteria:**
- Copy via Ctrl+C
- Paste via Ctrl+V
- Cut via Ctrl+X
- Paste offset from original
- Cross-diagram paste
- Connections copied within selection

### US-055: Keyboard Shortcuts
**As a** power user
**I want to** use keyboard shortcuts
**So that** I can work efficiently

**Acceptance Criteria:**
- Standard shortcuts (copy, paste, undo, etc.)
- Quick object creation shortcuts
- Navigation shortcuts
- Shortcut reference panel
- Customizable shortcuts

## 2.7 Drill-down Navigation

### US-060: Drill Down into Object
**As a** diagram viewer
**I want to** drill down into an object
**So that** I can see its internal structure

**Acceptance Criteria:**
- Double-click to drill down
- Context menu option
- Navigates to child diagram
- Breadcrumb updated
- Back navigation available

### US-061: Drill Up to Parent
**As a** diagram viewer
**I want to** navigate up to the parent level
**So that** I can see the broader context

**Acceptance Criteria:**
- Back button
- Breadcrumb click
- Keyboard shortcut
- Returns to parent diagram
- Maintains zoom/position context

### US-062: Breadcrumb Navigation
**As a** diagram viewer
**I want to** see my location in the hierarchy
**So that** I understand the context

**Acceptance Criteria:**
- Show full path
- Clickable breadcrumb items
- Current level highlighted
- Truncate long paths
- Tooltip for full names

### US-063: Object Preview on Hover
**As a** diagram viewer
**I want to** preview an object's contents
**So that** I can quickly see what's inside

**Acceptance Criteria:**
- Hover shows preview card
- Preview shows child count
- Preview shows description
- Click preview to drill down
- Keyboard accessible

## 2.8 Flows

### US-070: Create Flow
**As a** diagram editor
**I want to** create a flow
**So that** I can document a use case or process

**Acceptance Criteria:**
- Create flow from menu
- Enter flow name
- Select associated diagram
- Flow appears in flow list
- Can start adding steps

### US-071: Add Flow Steps
**As a** flow editor
**I want to** add steps to a flow
**So that** I can document the sequence

**Acceptance Criteria:**
- Add step from toolbar
- Select step type
- Configure step properties
- Step added to sequence
- Visual preview updates

### US-072: Edit Flow Step
**As a** flow editor
**I want to** edit a flow step
**So that** I can refine the documentation

**Acceptance Criteria:**
- Select step to edit
- Change step type
- Update description
- Change source/target (for messages)
- Reorder steps (drag)

### US-073: Create Alternate Path
**As a** flow editor
**I want to** create alternate paths
**So that** I can show conditional logic

**Acceptance Criteria:**
- Add alternate path step
- Define path conditions
- Add steps to each path
- Paths merge at end
- Visual indication of branches

### US-074: Create Parallel Path
**As a** flow editor
**I want to** create parallel paths
**So that** I can show concurrent execution

**Acceptance Criteria:**
- Add parallel path step
- Define parallel branches
- Add steps to each branch
- Visual indication of parallelism
- Sync point at end

### US-075: Play Flow
**As a** diagram viewer
**I want to** play through a flow
**So that** I can understand the sequence

**Acceptance Criteria:**
- Play button starts flow
- Step-by-step navigation
- Auto-play option
- Current step highlighted
- Objects animated
- Connections animated
- Description panel shows step info

### US-076: Delete Flow
**As a** flow editor
**I want to** delete a flow
**So that** I can remove outdated documentation

**Acceptance Criteria:**
- Delete from flow list
- Confirmation dialog
- Flow removed
- No impact on model objects
- Undo available

## 2.9 Tags & Organization

### US-080: Create Tag Group
**As a** project admin
**I want to** create tag groups
**So that** I can categorize tags

**Acceptance Criteria:**
- Create group from settings
- Enter group name
- Optional description
- Group appears in tag panel
- Can add tags to group

### US-081: Create Tag
**As a** project editor
**I want to** create tags
**So that** I can categorize objects

**Acceptance Criteria:**
- Create tag in group
- Enter tag name
- Choose tag color
- Tag available for use
- Appears in tag picker

### US-082: Apply Tags to Objects
**As a** diagram editor
**I want to** apply tags to objects
**So that** I can categorize them

**Acceptance Criteria:**
- Add tag from object panel
- Search/filter tags
- Multiple tags per object
- Remove tags
- Tags visible on object

### US-083: Filter by Tags
**As a** diagram viewer
**I want to** filter objects by tags
**So that** I can focus on specific categories

**Acceptance Criteria:**
- Open tag filter panel
- Select tags to include
- Objects without tags faded/hidden
- Filter persists during session
- Clear filter option

### US-084: Pin Tags in Flow
**As a** flow presenter
**I want to** pin tags during flow playback
**So that** I can highlight relevant attributes

**Acceptance Criteria:**
- Select tags to pin
- Tagged objects highlighted
- Non-tagged objects dimmed
- Pin state persists through flow
- Multiple tags can be pinned

## 2.10 Domains

### US-090: Create Domain
**As a** project editor
**I want to** create domains
**So that** I can organize objects logically

**Acceptance Criteria:**
- Create domain from menu
- Enter domain name
- Optional description
- Domain appears in tree
- Can nest domains

### US-091: Assign Objects to Domain
**As a** diagram editor
**I want to** assign objects to domains
**So that** I can organize the model

**Acceptance Criteria:**
- Set domain in object properties
- Drag object to domain in tree
- Object moves to domain
- Updates across all diagrams

### US-092: Browse by Domain
**As a** diagram viewer
**I want to** browse objects by domain
**So that** I can find related elements

**Acceptance Criteria:**
- Domain tree in sidebar
- Expand/collapse domains
- Click domain to filter
- Show object count per domain
- Search within domain

## 2.11 Technology Catalog

### US-100: Browse Tech Catalog
**As a** diagram editor
**I want to** browse the technology catalog
**So that** I can find technologies to assign

**Acceptance Criteria:**
- Catalog accessible from panel
- Categories/filters
- Search by name
- View tech details
- Select to assign

### US-101: Assign Technology to Object
**As a** diagram editor
**I want to** assign technologies to objects
**So that** I can document the tech stack

**Acceptance Criteria:**
- Add tech from object properties
- Search/browse catalog
- Multiple techs per object
- Tech icon shown on object
- Remove assigned tech

### US-102: Create Custom Technology
**As a** project admin
**I want to** create custom technologies
**So that** I can document proprietary tech

**Acceptance Criteria:**
- Create from catalog
- Enter name, description
- Upload icon
- Add documentation link
- Tech available for assignment

### US-103: Filter by Technology
**As a** diagram viewer
**I want to** filter objects by technology
**So that** I can see tech distribution

**Acceptance Criteria:**
- Select tech to filter
- Objects with tech highlighted
- Others faded/hidden
- Multiple tech filter
- Clear filter option

## 2.12 Comments & Collaboration

### US-110: Add Comment to Object
**As a** team member
**I want to** add comments to objects
**So that** I can discuss or ask questions

**Acceptance Criteria:**
- Add comment from object menu
- Select comment type
- Enter comment text
- @mention teammates
- Comment saved and visible

### US-111: Reply to Comment
**As a** team member
**I want to** reply to comments
**So that** I can continue the discussion

**Acceptance Criteria:**
- Reply button on comment
- Enter reply text
- @mentions in reply
- Thread view
- Notifications sent

### US-112: Resolve Comment
**As a** team member
**I want to** resolve comments
**So that** I can mark issues as addressed

**Acceptance Criteria:**
- Resolve button on comment
- Comment marked resolved
- Resolved comments hideable
- Can unresolve
- Resolution attribution

### US-113: View Comment Notifications
**As a** team member
**I want to** see comment notifications
**So that** I stay informed of discussions

**Acceptance Criteria:**
- Notification bell icon
- Unread count badge
- List of notifications
- Click to navigate
- Mark as read

### US-114: Real-time Presence
**As a** team member
**I want to** see who else is viewing/editing
**So that** I know about concurrent activity

**Acceptance Criteria:**
- Active user avatars shown
- Cursor positions visible
- Selection visible
- User list panel
- Colored indicators

## 2.13 Sharing & Permissions

### US-120: Create Share Link
**As a** project editor
**I want to** create a share link
**So that** I can share with stakeholders

**Acceptance Criteria:**
- Generate link from share menu
- Choose access level (view only)
- Optional password protection
- Optional expiration
- Copy link button

### US-121: Share Specific View
**As a** project editor
**I want to** share a specific diagram state
**So that** viewers see exactly what I intend

**Acceptance Criteria:**
- Share captures current view
- Zoom level preserved
- Selected objects preserved
- Active flow preserved
- Active tags preserved

### US-122: Embed Diagram
**As a** project editor
**I want to** embed diagrams in other tools
**So that** I can include in documentation

**Acceptance Criteria:**
- Generate embed code
- Customizable dimensions
- Interactive or static option
- Works in Confluence, Notion, etc.
- Auto-updates with changes

### US-123: Revoke Share Link
**As a** project editor
**I want to** revoke share links
**So that** I can control access

**Acceptance Criteria:**
- View active share links
- Revoke individual links
- Confirm revocation
- Link immediately invalid
- Viewers see access denied

## 2.14 Version Control

### US-130: Create Version
**As a** project editor
**I want to** create a named version
**So that** I can capture a milestone

**Acceptance Criteria:**
- Create version from menu
- Enter version name
- Optional description
- Snapshot created
- Version appears in timeline

### US-131: View Version History
**As a** project member
**I want to** view version history
**So that** I can see how architecture evolved

**Acceptance Criteria:**
- Version timeline view
- Version names and dates
- Version descriptions
- Created by attribution
- Click to preview version

### US-132: Compare Versions
**As a** project member
**I want to** compare two versions
**So that** I can see what changed

**Acceptance Criteria:**
- Select two versions
- Side-by-side view
- Added objects highlighted
- Removed objects highlighted
- Changed objects highlighted
- Connection diff

### US-133: Restore Version
**As a** project editor
**I want to** restore a previous version
**So that** I can revert changes

**Acceptance Criteria:**
- Restore button on version
- Confirmation dialog
- Warning about current changes
- Model restored
- New version created for audit

### US-134: Create Draft/Branch
**As a** project editor
**I want to** create a draft
**So that** I can work on changes in isolation

**Acceptance Criteria:**
- Create draft from current state
- Name the draft
- Draft appears in list
- Can switch to draft
- Draft edits isolated

### US-135: Merge Draft
**As a** project editor
**I want to** merge a draft
**So that** I can apply reviewed changes

**Acceptance Criteria:**
- Merge button on draft
- Preview changes
- Resolve conflicts if any
- Merge creates new version
- Draft archived

## 2.15 Export

### US-140: Export as Image
**As a** project member
**I want to** export diagrams as images
**So that** I can use in presentations

**Acceptance Criteria:**
- Export to PNG
- Export to SVG
- Choose theme (light/dark)
- Choose resolution
- Download triggered

### US-141: Export as PDF
**As a** project member
**I want to** export as PDF
**So that** I can share documentation

**Acceptance Criteria:**
- Export current diagram
- Export all diagrams
- Include metadata option
- Choose orientation
- Download PDF

### US-142: Export Model Data
**As a** project admin
**I want to** export model data
**So that** I can backup or migrate

**Acceptance Criteria:**
- Export to JSON
- Export to CSV
- Choose scope (full/partial)
- Include all metadata
- Download file

### US-143: Export for AI/LLM
**As a** project member
**I want to** export in LLM-friendly format
**So that** I can use with AI tools

**Acceptance Criteria:**
- Export as Markdown
- Export as LLMs.txt
- Structured format
- Include descriptions
- Download file

### US-144: Export to Code Formats
**As a** project member
**I want to** export to code formats
**So that** I can use with other tools

**Acceptance Criteria:**
- Export to PlantUML
- Export to Mermaid
- Export to Structurizr DSL
- Valid syntax output
- Download file

## 2.16 Import

### US-150: Import JSON
**As a** project editor
**I want to** import JSON data
**So that** I can load existing models

**Acceptance Criteria:**
- Upload JSON file
- Validate format
- Preview import
- Merge or replace option
- Import executed

### US-151: Import from Other Formats
**As a** project editor
**I want to** import from other formats
**So that** I can migrate from other tools

**Acceptance Criteria:**
- Import PlantUML
- Import Structurizr DSL
- Parse and convert
- Preview result
- Apply import

## 2.17 Search & Discovery

### US-160: Global Search
**As a** project member
**I want to** search across the model
**So that** I can find specific elements

**Acceptance Criteria:**
- Search box in header
- Search by name
- Search by description
- Search by technology
- Results with context
- Click to navigate

### US-161: Advanced Filters
**As a** project member
**I want to** apply advanced filters
**So that** I can narrow results

**Acceptance Criteria:**
- Filter by object type
- Filter by status
- Filter by domain
- Filter by owner
- Combine multiple filters
- Save filter presets

### US-162: Jump to Object
**As a** project member
**I want to** quickly jump to an object
**So that** I can navigate efficiently

**Acceptance Criteria:**
- Command palette (Ctrl+K)
- Type to search
- Recent items shown
- Keyboard navigation
- Enter to jump

## 2.18 User Settings

### US-170: Update Profile
**As a** user
**I want to** update my profile
**So that** teammates can identify me

**Acceptance Criteria:**
- Upload profile picture
- Change display name
- Update email
- Save changes

### US-171: Notification Preferences
**As a** user
**I want to** manage notification preferences
**So that** I control what alerts I receive

**Acceptance Criteria:**
- Toggle email notifications
- Toggle in-app notifications
- Per-type settings
- Quiet hours option
- Save preferences

### US-172: Theme Preference
**As a** user
**I want to** choose my theme
**So that** I have a comfortable experience

**Acceptance Criteria:**
- Light theme option
- Dark theme option
- System default option
- Theme applies immediately
- Persists across sessions

### US-173: Keyboard Shortcuts Customization
**As a** power user
**I want to** customize shortcuts
**So that** I can work efficiently

**Acceptance Criteria:**
- View all shortcuts
- Edit shortcut bindings
- Reset to defaults
- Conflict detection
- Save customization

## 2.19 Admin & Billing

### US-180: Manage Subscription
**As a** workspace owner
**I want to** manage my subscription
**So that** I can control costs

**Acceptance Criteria:**
- View current plan
- Upgrade/downgrade option
- View usage
- Update payment method
- View invoices

### US-181: View Usage Analytics
**As a** workspace admin
**I want to** view usage analytics
**So that** I understand adoption

**Acceptance Criteria:**
- Active users chart
- Diagram activity
- Popular objects
- Export usage
- Date range selection

---

# 3. UI COMPONENTS & WIDGETS

## 3.1 Core Layout Components

### 3.1.1 App Shell
- `<AppShell>` - Main application wrapper
- `<TopBar>` - Global navigation header
- `<SidePanel>` - Collapsible left sidebar
- `<PropertiesPanel>` - Right sidebar for details
- `<BottomBar>` - Status bar (optional)
- `<MainContent>` - Central content area

### 3.1.2 Navigation
- `<Breadcrumb>` - Hierarchical path display
- `<NavMenu>` - Main navigation menu
- `<TabBar>` - Tab-based navigation
- `<TreeView>` - Hierarchical tree navigation
- `<CommandPalette>` - Quick command search (Ctrl+K)

### 3.1.3 Modal & Overlay
- `<Modal>` - Standard modal dialog
- `<Drawer>` - Slide-in panel
- `<Popover>` - Contextual popup
- `<Tooltip>` - Hover information
- `<ContextMenu>` - Right-click menu
- `<DropdownMenu>` - Click dropdown
- `<Toast>` - Notification toast
- `<ConfirmDialog>` - Confirmation modal

## 3.2 Canvas Components (SvelteFlow)

### 3.2.1 Core Canvas
- `<DiagramCanvas>` - Main SvelteFlow wrapper
- `<CanvasBackground>` - Grid/dots background
- `<Minimap>` - Navigation minimap
- `<CanvasControls>` - Zoom controls
- `<SelectionBox>` - Multi-select rectangle

### 3.2.2 Node Components (C4 Objects)
- `<ActorNode>` - External user/system
- `<SystemNode>` - Software system (Level 1)
- `<ContainerNode>` - Container (Level 2)
- `<ComponentNode>` - Component (Level 3)
- `<GroupNode>` - Visual grouping
- `<StoreNode>` - Database/cache
- `<GenericNode>` - Custom object
- `<NodeHandle>` - Connection point
- `<NodeToolbar>` - Quick actions on hover
- `<NodeResizer>` - Resize handles
- `<NodeBadge>` - Status/icon badge

### 3.2.3 Edge Components (Connections)
- `<ConnectionEdge>` - Standard connection
- `<AnimatedEdge>` - Flow animation
- `<LabeledEdge>` - Edge with label
- `<BidirectionalEdge>` - Two-way arrow
- `<EdgeLabel>` - Editable label
- `<EdgeButton>` - Action button on edge

### 3.2.4 Canvas Overlays
- `<FlowOverlay>` - Flow step highlights
- `<CommentMarker>` - Comment indicators
- `<PresenceCursor>` - Other users' cursors
- `<SelectionHighlight>` - Selected by others

## 3.3 Form Components

### 3.3.1 Inputs
- `<TextInput>` - Single line text
- `<TextArea>` - Multi-line text
- `<MarkdownEditor>` - Rich text with markdown
- `<NumberInput>` - Numeric input
- `<Select>` - Dropdown select
- `<MultiSelect>` - Multiple selection
- `<Combobox>` - Searchable select
- `<Checkbox>` - Boolean checkbox
- `<RadioGroup>` - Radio options
- `<Toggle>` - On/off switch
- `<Slider>` - Range slider
- `<ColorPicker>` - Color selection
- `<IconPicker>` - Icon selection
- `<DatePicker>` - Date selection
- `<FileUpload>` - File upload

### 3.3.2 Form Layout
- `<Form>` - Form wrapper
- `<FormField>` - Field with label
- `<FormSection>` - Grouped fields
- `<FormActions>` - Submit/cancel buttons
- `<InlineEdit>` - Click-to-edit

## 3.4 Data Display Components

### 3.4.1 Lists & Tables
- `<DataTable>` - Sortable, filterable table
- `<List>` - Simple list
- `<ListItem>` - List row
- `<VirtualList>` - Virtualized long list
- `<Grid>` - Grid layout
- `<Card>` - Content card
- `<CardGrid>` - Grid of cards

### 3.4.2 Content Display
- `<Avatar>` - User avatar
- `<AvatarGroup>` - Multiple avatars
- `<Badge>` - Status badge
- `<Tag>` - Label tag
- `<TagGroup>` - Multiple tags
- `<Icon>` - Icon display
- `<Thumbnail>` - Image thumbnail
- `<EmptyState>` - No content placeholder
- `<Skeleton>` - Loading placeholder
- `<ProgressBar>` - Progress indicator
- `<Spinner>` - Loading spinner

### 3.4.3 Information Display
- `<StatCard>` - Metric display
- `<Timeline>` - Vertical timeline
- `<Diff>` - Comparison view
- `<CodeBlock>` - Code display
- `<Markdown>` - Rendered markdown

## 3.5 Specialized Widgets

### 3.5.1 Object Widgets
- `<ObjectCard>` - Object summary card
- `<ObjectPreview>` - Hover preview
- `<ObjectList>` - List of objects
- `<ObjectTree>` - Hierarchical objects
- `<ObjectSearch>` - Search with results
- `<ObjectPicker>` - Select object dialog

### 3.5.2 Properties Widgets
- `<PropertiesForm>` - Object properties editor
- `<MetadataEditor>` - Custom fields editor
- `<TechnologyPicker>` - Tech selection
- `<OwnerPicker>` - Team/user picker
- `<StatusSelector>` - Status dropdown
- `<LinkEditor>` - External links list

### 3.5.3 Flow Widgets
- `<FlowList>` - Available flows
- `<FlowEditor>` - Flow step editor
- `<FlowPlayer>` - Playback controls
- `<FlowTimeline>` - Step timeline
- `<StepEditor>` - Individual step edit
- `<PathEditor>` - Branch path editor

### 3.5.4 Tag Widgets
- `<TagManager>` - Tag CRUD panel
- `<TagPicker>` - Tag selection
- `<TagFilter>` - Filter by tags
- `<TagGroupEditor>` - Group management

### 3.5.5 Comment Widgets
- `<CommentThread>` - Comment with replies
- `<CommentEditor>` - New comment form
- `<CommentList>` - All comments
- `<MentionInput>` - @mention autocomplete

### 3.5.6 Version Widgets
- `<VersionTimeline>` - Version history
- `<VersionCard>` - Version summary
- `<VersionCompare>` - Diff view
- `<DraftManager>` - Draft/branch panel
- `<MergePreview>` - Merge changes view

### 3.5.7 Share Widgets
- `<ShareDialog>` - Share options
- `<LinkGenerator>` - Create share link
- `<EmbedCode>` - Embed snippet
- `<PermissionEditor>` - Access control
- `<LinkManager>` - Active links list

### 3.5.8 Export Widgets
- `<ExportDialog>` - Export options
- `<FormatSelector>` - Output format
- `<ExportPreview>` - Preview output
- `<ImportDialog>` - Import wizard

### 3.5.9 Search Widgets
- `<GlobalSearch>` - Header search
- `<SearchResults>` - Results list
- `<FilterPanel>` - Advanced filters
- `<QuickJump>` - Command palette results

### 3.5.10 Collaboration Widgets
- `<PresenceIndicator>` - Active users
- `<UserCursor>` - Remote cursor
- `<NotificationBell>` - Notification icon
- `<NotificationList>` - Notification panel
- `<ActivityFeed>` - Recent activity

## 3.6 Layout & Utility Components

### 3.6.1 Layout
- `<Container>` - Max-width container
- `<Stack>` - Vertical stack
- `<HStack>` - Horizontal stack
- `<Split>` - Resizable split panes
- `<Collapse>` - Collapsible section
- `<Accordion>` - Accordion panels
- `<Tabs>` - Tabbed content
- `<Spacer>` - Flexible spacer

### 3.6.2 Utility
- `<Portal>` - Render in portal
- `<ClickOutside>` - Detect outside clicks
- `<Transition>` - Animation wrapper
- `<ErrorBoundary>` - Error handling
- `<Suspense>` - Loading boundary
- `<KeyboardShortcut>` - Shortcut handler

---

# 4. SCREENS & PAGES

## 4.1 Public Pages (Unauthenticated)

### 4.1.1 Landing Page
**Route:** `/`
**Purpose:** Marketing page for visitors
**Components:**
- Hero section
- Feature highlights
- Pricing overview
- Testimonials
- CTA buttons

### 4.1.2 Login Page
**Route:** `/login`
**Purpose:** User authentication
**Components:**
- `<LoginForm>` (email, password)
- OAuth buttons
- "Forgot password" link
- "Sign up" link
- Error messages

### 4.1.3 Registration Page
**Route:** `/register`
**Purpose:** New user signup
**Components:**
- `<RegisterForm>` (name, email, password)
- OAuth buttons
- Terms acceptance
- "Already have account" link

### 4.1.4 Password Reset Page
**Route:** `/reset-password`
**Purpose:** Request password reset
**Components:**
- Email input
- Submit button
- Success message
- Back to login link

### 4.1.5 Set New Password Page
**Route:** `/reset-password/:token`
**Purpose:** Set new password from reset link
**Components:**
- New password input
- Confirm password
- Submit button
- Validation feedback

### 4.1.6 Email Verification Page
**Route:** `/verify-email/:token`
**Purpose:** Confirm email address
**Components:**
- Verification status
- Resend link option
- Continue to app button

### 4.1.7 Shared View Page
**Route:** `/share/:linkId`
**Purpose:** View shared diagram (no auth required)
**Components:**
- Read-only diagram canvas
- Flow playback (if shared)
- Limited navigation
- "Create account" CTA

## 4.2 Onboarding Pages

### 4.2.1 Welcome Page
**Route:** `/welcome`
**Purpose:** Post-registration welcome
**Components:**
- Welcome message
- Create workspace button
- Browse templates button
- Tutorial option

### 4.2.2 Create Workspace Page
**Route:** `/onboarding/workspace`
**Purpose:** Set up first workspace
**Components:**
- Workspace name input
- Optional description
- Invite team (skip option)
- Continue button

### 4.2.3 Choose Template Page
**Route:** `/onboarding/template`
**Purpose:** Start with a template
**Components:**
- Template gallery grid
- Template previews
- Filter by category
- "Start blank" option
- Select button

### 4.2.4 Tutorial Page
**Route:** `/onboarding/tutorial`
**Purpose:** Interactive walkthrough
**Components:**
- Step-by-step guide
- Interactive highlights
- Skip button
- Progress indicator

## 4.3 Dashboard Pages

### 4.3.1 Home Dashboard
**Route:** `/dashboard`
**Purpose:** Main landing after login
**Components:**
- Recent projects grid
- Quick actions
- Activity feed
- Workspace switcher

### 4.3.2 Projects List Page
**Route:** `/dashboard/projects`
**Purpose:** Browse all projects
**Components:**
- Project grid/list toggle
- Search projects
- Filter by status
- Sort options
- Create project button
- Project cards with actions

### 4.3.3 Templates Gallery Page
**Route:** `/dashboard/templates`
**Purpose:** Browse available templates
**Components:**
- Template categories
- Template cards
- Preview modal
- Use template button
- Filter/search

### 4.3.4 Activity Page
**Route:** `/dashboard/activity`
**Purpose:** View recent activity
**Components:**
- Activity feed/timeline
- Filter by type
- Filter by project
- Filter by user
- Pagination

### 4.3.5 Notifications Page
**Route:** `/dashboard/notifications`
**Purpose:** View all notifications
**Components:**
- Notification list
- Mark all read button
- Filter by type
- Click to navigate
- Pagination

## 4.4 Project Pages

### 4.4.1 Project Overview Page
**Route:** `/project/:id`
**Purpose:** Project home/summary
**Components:**
- Project header (name, description)
- Quick stats
- Recent diagrams
- Recent activity
- Team members
- Settings link

### 4.4.2 Diagram Editor Page
**Route:** `/project/:id/diagram/:diagramId`
**Purpose:** Main diagramming interface
**Components:**
- `<DiagramCanvas>` (full canvas)
- `<TopBar>` (project nav, actions)
- `<SidePanel>` (object tree, flows, tags)
- `<PropertiesPanel>` (selected object details)
- `<Toolbar>` (diagram tools)
- `<Minimap>`
- `<CanvasControls>`
- `<FlowPlayer>` (when flow active)

### 4.4.3 Model Browser Page
**Route:** `/project/:id/model`
**Purpose:** Browse all model objects
**Components:**
- Object tree view
- Domain filter
- Type filter
- Search
- Object list/grid
- Bulk actions

### 4.4.4 Flows List Page
**Route:** `/project/:id/flows`
**Purpose:** Manage all flows
**Components:**
- Flow list/cards
- Create flow button
- Search flows
- Filter by diagram
- Flow preview
- Edit/delete actions

### 4.4.5 Tags Management Page
**Route:** `/project/:id/tags`
**Purpose:** Manage tags and groups
**Components:**
- Tag group list
- Tags within groups
- Create group button
- Create tag button
- Edit/delete actions
- Drag to reorder

### 4.4.6 Technology Catalog Page
**Route:** `/project/:id/technologies`
**Purpose:** Browse and manage technologies
**Components:**
- Tech category tabs
- Tech grid/list
- Search
- Add custom tech
- Tech usage report

### 4.4.7 Versions Page
**Route:** `/project/:id/versions`
**Purpose:** Version history and management
**Components:**
- Version timeline
- Create version button
- Version cards
- Compare button
- Restore button
- Draft list

### 4.4.8 Comments Page
**Route:** `/project/:id/comments`
**Purpose:** All project comments
**Components:**
- Comment list
- Filter by status
- Filter by type
- Filter by object
- Resolve/unresolve

### 4.4.9 Project Settings Page
**Route:** `/project/:id/settings`
**Purpose:** Project configuration
**Components:**
- General settings form
- Danger zone (delete)
- Default diagram setting
- Tag group settings

### 4.4.10 Project Sharing Page
**Route:** `/project/:id/sharing`
**Purpose:** Manage share links and embeds
**Components:**
- Create share link
- Active links list
- Revoke links
- Embed code generator
- Access log

### 4.4.11 Project Export Page
**Route:** `/project/:id/export`
**Purpose:** Export project data
**Components:**
- Format selector
- Scope selector
- Options (theme, metadata)
- Preview
- Download button

### 4.4.12 Project Import Page
**Route:** `/project/:id/import`
**Purpose:** Import data into project
**Components:**
- File upload
- Format detection
- Preview/validate
- Merge options
- Import button

## 4.5 Workspace Pages

### 4.5.1 Workspace Settings Page
**Route:** `/workspace/:id/settings`
**Purpose:** Workspace configuration
**Components:**
- General settings
- Branding upload
- Default settings
- Delete workspace

### 4.5.2 Members Page
**Route:** `/workspace/:id/members`
**Purpose:** Manage workspace members
**Components:**
- Member list table
- Invite button
- Role editor
- Remove member
- Pending invites

### 4.5.3 Teams Page
**Route:** `/workspace/:id/teams`
**Purpose:** Manage teams
**Components:**
- Team list
- Create team button
- Team members
- Edit team
- Delete team

### 4.5.4 Billing Page
**Route:** `/workspace/:id/billing`
**Purpose:** Subscription management
**Components:**
- Current plan card
- Usage stats
- Upgrade/downgrade
- Payment method
- Invoice history

### 4.5.5 Workspace Analytics Page
**Route:** `/workspace/:id/analytics`
**Purpose:** Usage analytics
**Components:**
- Active users chart
- Activity over time
- Popular projects
- Export report

## 4.6 User Pages

### 4.6.1 Profile Page
**Route:** `/profile`
**Purpose:** User profile management
**Components:**
- Avatar upload
- Name editor
- Email display
- Password change
- Delete account

### 4.6.2 Preferences Page
**Route:** `/preferences`
**Purpose:** User preferences
**Components:**
- Theme selector
- Notification toggles
- Email preferences
- Language selector

### 4.6.3 Keyboard Shortcuts Page
**Route:** `/preferences/shortcuts`
**Purpose:** Customize shortcuts
**Components:**
- Shortcut list
- Edit shortcut
- Reset defaults
- Search shortcuts

## 4.7 Error Pages

### 4.7.1 404 Not Found
**Route:** `*`
**Purpose:** Page not found
**Components:**
- Error message
- Home link
- Back button

### 4.7.2 403 Forbidden
**Route:** (programmatic)
**Purpose:** Access denied
**Components:**
- Error message
- Request access option
- Back button

### 4.7.3 500 Server Error
**Route:** (programmatic)
**Purpose:** Server error
**Components:**
- Error message
- Retry button
- Contact support

---

# 5. NAVIGATION SYSTEM

## 5.1 Navigation Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         TOP BAR (Global)                             │
│  [Logo] [Workspace▾] [Project▾] │ [Search] │ [Notifications] [User▾]│
├─────────────────────────────────────────────────────────────────────┤
│         │                                              │            │
│         │                                              │            │
│  SIDE   │              MAIN CONTENT                    │  PROPS     │
│  PANEL  │              (Canvas/Page)                   │  PANEL     │
│         │                                              │            │
│ [Tree]  │  ┌─────────────────────────────────────┐    │ [Object]   │
│ [Flows] │  │                                     │    │ [Details]  │
│ [Tags]  │  │          Diagram Canvas             │    │ [Actions]  │
│         │  │                                     │    │            │
│         │  └─────────────────────────────────────┘    │            │
│         │  [Toolbar] [Breadcrumb] [Zoom] [Minimap]    │            │
├─────────────────────────────────────────────────────────────────────┤
│                        BOTTOM BAR (Status)                          │
│  [Sync Status] [Active Users] [Selection Info]          [Help] [?] │
└─────────────────────────────────────────────────────────────────────┘
```

## 5.2 Navigation Hierarchy

```
App Root
├── Public Routes (no auth)
│   ├── / (Landing)
│   ├── /login
│   ├── /register
│   ├── /reset-password
│   └── /share/:linkId
│
├── Authenticated Routes
│   ├── /dashboard
│   │   ├── /dashboard/projects
│   │   ├── /dashboard/templates
│   │   ├── /dashboard/activity
│   │   └── /dashboard/notifications
│   │
│   ├── /project/:projectId
│   │   ├── /project/:id (overview)
│   │   ├── /project/:id/diagram/:diagramId ⭐ (main editor)
│   │   ├── /project/:id/model
│   │   ├── /project/:id/flows
│   │   ├── /project/:id/tags
│   │   ├── /project/:id/technologies
│   │   ├── /project/:id/versions
│   │   ├── /project/:id/comments
│   │   ├── /project/:id/settings
│   │   ├── /project/:id/sharing
│   │   ├── /project/:id/export
│   │   └── /project/:id/import
│   │
│   ├── /workspace/:workspaceId
│   │   ├── /workspace/:id/settings
│   │   ├── /workspace/:id/members
│   │   ├── /workspace/:id/teams
│   │   ├── /workspace/:id/billing
│   │   └── /workspace/:id/analytics
│   │
│   └── /user
│       ├── /profile
│       ├── /preferences
│       └── /preferences/shortcuts
│
└── Onboarding Routes
    ├── /welcome
    ├── /onboarding/workspace
    ├── /onboarding/template
    └── /onboarding/tutorial
```

## 5.3 Navigation Components

### 5.3.1 Top Bar Navigation
```
┌─────────────────────────────────────────────────────────────────────┐
│ [🏠 Logo]  [Acme Corp ▾]  [E-Commerce Platform ▾]  │  🔍  │ 🔔 [JD▾] │
└─────────────────────────────────────────────────────────────────────┘

- Logo: Always returns to /dashboard
- Workspace Dropdown: Switch workspaces, create new
- Project Dropdown: Switch projects, recent projects
- Search: Global search (Ctrl+K triggers command palette)
- Notifications: Bell icon with unread count
- User Menu: Profile, preferences, logout
```

### 5.3.2 Side Panel Navigation
```
┌──────────────────────┐
│ 📊 Diagrams          │ ← Expandable section
│   └─ Context         │
│   └─ Containers      │
│   └─ Components      │
├──────────────────────┤
│ 🌳 Model Tree        │ ← Object hierarchy
│   └─ Systems         │
│       └─ API Gateway │
│       └─ Web App     │
├──────────────────────┤
│ 🔄 Flows             │ ← Flow list
│   └─ User Login      │
│   └─ Checkout        │
├──────────────────────┤
│ 🏷️ Tags              │ ← Tag groups
│   └─ Status          │
│   └─ Team            │
└──────────────────────┘
```

### 5.3.3 Breadcrumb Navigation
```
Landscape > Payment Domain > Payment System > API Container > Auth Component
    ↑           ↑               ↑                ↑              ↑
  Level 0    Domain         Level 1          Level 2        Level 3

- Each segment is clickable
- Navigates to that level's diagram
- Current level is highlighted
```

### 5.3.4 Context Menu Navigation
```
Right-click on object:
┌─────────────────────────┐
│ 📂 Drill Down           │ → Enter object
│ 📤 Drill Up             │ → Go to parent
│ ─────────────────────── │
│ ✏️ Edit Properties      │
│ 📋 Copy                 │
│ 📑 Duplicate            │
│ 🗑️ Delete               │
│ ─────────────────────── │
│ 🔗 Copy Link            │
│ 💬 Add Comment          │
│ 🏷️ Manage Tags          │
└─────────────────────────┘
```

### 5.3.5 Command Palette (Ctrl+K)
```
┌─────────────────────────────────────────┐
│ 🔍 Search or type command...            │
├─────────────────────────────────────────┤
│ Recent                                  │
│   🔷 API Gateway                        │
│   🔷 User Authentication Flow           │
│   📊 Container Diagram                  │
├─────────────────────────────────────────┤
│ Actions                                 │
│   ➕ Create new object                  │
│   📊 Create new diagram                 │
│   🔄 Create new flow                    │
│   📤 Export diagram                     │
├─────────────────────────────────────────┤
│ Navigation                              │
│   🏠 Go to Dashboard                    │
│   ⚙️ Project Settings                   │
│   👥 Team Members                       │
└─────────────────────────────────────────┘
```

## 5.4 Navigation State Management

### 5.4.1 URL State
```typescript
// Diagram view URL structure
/project/:projectId/diagram/:diagramId?
  selected=obj1,obj2&
  zoom=0.8&
  x=100&
  y=200&
  flow=flowId&
  step=3&
  tags=tag1,tag2

// Query parameters preserved on navigation
// Deep linking supported
```

### 5.4.2 Navigation Store
```typescript
interface NavigationState {
  // Current location
  workspaceId: string | null;
  projectId: string | null;
  diagramId: string | null;

  // Breadcrumb path
  path: BreadcrumbItem[];

  // History for back/forward
  history: HistoryEntry[];
  historyIndex: number;

  // UI state
  sidePanelOpen: boolean;
  sidePanelTab: 'diagrams' | 'model' | 'flows' | 'tags';
  propertiesPanelOpen: boolean;

  // Canvas state
  viewport: { x: number; y: number; zoom: number };
  selectedObjects: string[];

  // Flow state
  activeFlowId: string | null;
  activeFlowStep: number;

  // Filter state
  activeTagFilters: string[];
}
```

## 5.5 Keyboard Navigation

### 5.5.1 Global Shortcuts
| Shortcut | Action |
|----------|--------|
| `Ctrl+K` | Open command palette |
| `Ctrl+/` | Open keyboard shortcuts help |
| `Escape` | Close modal/deselect |
| `Ctrl+S` | Save (manual save if needed) |
| `Ctrl+Z` | Undo |
| `Ctrl+Shift+Z` | Redo |

### 5.5.2 Canvas Shortcuts
| Shortcut | Action |
|----------|--------|
| `Space+Drag` | Pan canvas |
| `Scroll` | Zoom in/out |
| `Ctrl+0` | Fit to view |
| `Ctrl+1` | Zoom to 100% |
| `Delete` | Delete selected |
| `Ctrl+A` | Select all |
| `Ctrl+D` | Duplicate |
| `Ctrl+C/V/X` | Copy/paste/cut |
| `Enter` | Drill down into selected |
| `Backspace` | Drill up to parent |
| `Arrow keys` | Nudge selected |

### 5.5.3 Object Creation Shortcuts
| Shortcut | Action |
|----------|--------|
| `A` | Add Actor |
| `S` | Add System |
| `C` | Add Container |
| `P` | Add Component |
| `G` | Add Group |
| `D` | Add Database/Store |

---

# 6. PROJECT ARCHITECTURE

## 6.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              CLIENT                                      │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │                     SvelteKit Application                          │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐               │  │
│  │  │   Pages/    │  │  Components │  │   Stores    │               │  │
│  │  │   Routes    │  │             │  │   (State)   │               │  │
│  │  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘               │  │
│  │         │                │                │                       │  │
│  │         └────────────────┼────────────────┘                       │  │
│  │                          │                                        │  │
│  │  ┌───────────────────────┴───────────────────────────────────┐   │  │
│  │  │                    SvelteFlow                              │   │  │
│  │  │  (Canvas, Nodes, Edges, Interactions)                      │   │  │
│  │  └───────────────────────────────────────────────────────────┘   │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│                                    │                                     │
│                                    │ API Calls                           │
│                                    ▼                                     │
├─────────────────────────────────────────────────────────────────────────┤
│                              SERVER                                      │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │                     SvelteKit Server                               │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐               │  │
│  │  │    API      │  │   Auth      │  │    SSR      │               │  │
│  │  │   Routes    │  │  Middleware │  │  (Optional) │               │  │
│  │  └──────┬──────┘  └──────┬──────┘  └─────────────┘               │  │
│  │         │                │                                        │  │
│  │         └────────────────┼────────────────────────────────────┐  │  │
│  │                          │                                    │  │  │
│  │  ┌───────────────────────┴────────────────────────────────┐  │  │  │
│  │  │                  Service Layer                          │  │  │  │
│  │  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐      │  │  │  │
│  │  │  │ Project │ │ Diagram │ │  Model  │ │  User   │      │  │  │  │
│  │  │  │ Service │ │ Service │ │ Service │ │ Service │      │  │  │  │
│  │  │  └────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘      │  │  │  │
│  │  └───────┼───────────┼───────────┼───────────┼────────────┘  │  │  │
│  │          │           │           │           │               │  │  │
│  │  ┌───────┴───────────┴───────────┴───────────┴────────────┐  │  │  │
│  │  │                  Data Access Layer                      │  │  │  │
│  │  │  ┌─────────────────────┐  ┌─────────────────────┐      │  │  │  │
│  │  │  │    Prisma ORM       │  │   Redis Client      │      │  │  │  │
│  │  │  └─────────┬───────────┘  └──────────┬──────────┘      │  │  │  │
│  │  └────────────┼──────────────────────────┼─────────────────┘  │  │  │
│  └───────────────┼──────────────────────────┼─────────────────────┘  │
│                  │                          │                         │
├──────────────────┼──────────────────────────┼─────────────────────────┤
│                  │      DATABASES           │                         │
│  ┌───────────────┴───────────┐  ┌──────────┴─────────────┐          │
│  │      PostgreSQL           │  │        Redis           │          │
│  │  ┌─────────────────────┐  │  │  ┌─────────────────┐   │          │
│  │  │ Users, Workspaces,  │  │  │  │ Sessions,       │   │          │
│  │  │ Projects, Models,   │  │  │  │ Real-time state,│   │          │
│  │  │ Diagrams, Versions  │  │  │  │ Presence, Cache │   │          │
│  │  └─────────────────────┘  │  │  └─────────────────┘   │          │
│  └───────────────────────────┘  └────────────────────────┘          │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │                     File Storage (S3/R2)                        │ │
│  │  Images, Exports, Backups                                       │ │
│  └────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

## 6.2 Project Structure

```
/
├── src/
│   ├── app.html                    # HTML template
│   ├── app.css                     # Global styles
│   ├── app.d.ts                    # Type declarations
│   │
│   ├── lib/                        # Library code
│   │   ├── components/             # UI Components
│   │   │   ├── ui/                 # Generic UI (buttons, inputs, etc.)
│   │   │   │   ├── Button.svelte
│   │   │   │   ├── Input.svelte
│   │   │   │   ├── Modal.svelte
│   │   │   │   ├── Dropdown.svelte
│   │   │   │   └── ...
│   │   │   │
│   │   │   ├── layout/             # Layout components
│   │   │   │   ├── AppShell.svelte
│   │   │   │   ├── TopBar.svelte
│   │   │   │   ├── SidePanel.svelte
│   │   │   │   ├── PropertiesPanel.svelte
│   │   │   │   └── ...
│   │   │   │
│   │   │   ├── canvas/             # SvelteFlow components
│   │   │   │   ├── DiagramCanvas.svelte
│   │   │   │   ├── nodes/
│   │   │   │   │   ├── ActorNode.svelte
│   │   │   │   │   ├── SystemNode.svelte
│   │   │   │   │   ├── ContainerNode.svelte
│   │   │   │   │   ├── ComponentNode.svelte
│   │   │   │   │   ├── GroupNode.svelte
│   │   │   │   │   └── StoreNode.svelte
│   │   │   │   ├── edges/
│   │   │   │   │   ├── ConnectionEdge.svelte
│   │   │   │   │   ├── AnimatedEdge.svelte
│   │   │   │   │   └── LabeledEdge.svelte
│   │   │   │   ├── overlays/
│   │   │   │   │   ├── FlowOverlay.svelte
│   │   │   │   │   ├── CommentMarker.svelte
│   │   │   │   │   └── PresenceCursor.svelte
│   │   │   │   └── controls/
│   │   │   │       ├── Toolbar.svelte
│   │   │   │       ├── Minimap.svelte
│   │   │   │       └── ZoomControls.svelte
│   │   │   │
│   │   │   ├── widgets/            # Feature-specific widgets
│   │   │   │   ├── objects/
│   │   │   │   │   ├── ObjectCard.svelte
│   │   │   │   │   ├── ObjectTree.svelte
│   │   │   │   │   ├── ObjectPicker.svelte
│   │   │   │   │   └── PropertiesForm.svelte
│   │   │   │   ├── flows/
│   │   │   │   │   ├── FlowList.svelte
│   │   │   │   │   ├── FlowEditor.svelte
│   │   │   │   │   ├── FlowPlayer.svelte
│   │   │   │   │   └── StepEditor.svelte
│   │   │   │   ├── tags/
│   │   │   │   │   ├── TagManager.svelte
│   │   │   │   │   ├── TagPicker.svelte
│   │   │   │   │   └── TagFilter.svelte
│   │   │   │   ├── versions/
│   │   │   │   │   ├── VersionTimeline.svelte
│   │   │   │   │   ├── VersionCompare.svelte
│   │   │   │   │   └── DraftManager.svelte
│   │   │   │   ├── comments/
│   │   │   │   │   ├── CommentThread.svelte
│   │   │   │   │   ├── CommentEditor.svelte
│   │   │   │   │   └── CommentList.svelte
│   │   │   │   ├── share/
│   │   │   │   │   ├── ShareDialog.svelte
│   │   │   │   │   ├── EmbedCode.svelte
│   │   │   │   │   └── LinkManager.svelte
│   │   │   │   └── export/
│   │   │   │       ├── ExportDialog.svelte
│   │   │   │       ├── ImportDialog.svelte
│   │   │   │       └── FormatSelector.svelte
│   │   │   │
│   │   │   └── navigation/         # Navigation components
│   │   │       ├── Breadcrumb.svelte
│   │   │       ├── CommandPalette.svelte
│   │   │       ├── NavMenu.svelte
│   │   │       └── TreeView.svelte
│   │   │
│   │   ├── stores/                 # Svelte stores (state)
│   │   │   ├── auth.ts             # Authentication state
│   │   │   ├── workspace.ts        # Current workspace
│   │   │   ├── project.ts          # Current project
│   │   │   ├── diagram.ts          # Diagram state (nodes, edges)
│   │   │   ├── selection.ts        # Selection state
│   │   │   ├── flow.ts             # Active flow state
│   │   │   ├── navigation.ts       # Navigation state
│   │   │   ├── ui.ts               # UI state (panels, modals)
│   │   │   ├── presence.ts         # Real-time presence
│   │   │   └── history.ts          # Undo/redo history
│   │   │
│   │   ├── services/               # API services
│   │   │   ├── api.ts              # Base API client
│   │   │   ├── auth.service.ts
│   │   │   ├── workspace.service.ts
│   │   │   ├── project.service.ts
│   │   │   ├── diagram.service.ts
│   │   │   ├── model.service.ts
│   │   │   ├── flow.service.ts
│   │   │   ├── version.service.ts
│   │   │   ├── comment.service.ts
│   │   │   ├── share.service.ts
│   │   │   └── export.service.ts
│   │   │
│   │   ├── types/                  # TypeScript types
│   │   │   ├── index.ts            # Re-exports
│   │   │   ├── auth.ts
│   │   │   ├── workspace.ts
│   │   │   ├── project.ts
│   │   │   ├── model.ts            # C4 model types
│   │   │   ├── diagram.ts
│   │   │   ├── flow.ts
│   │   │   ├── tag.ts
│   │   │   ├── version.ts
│   │   │   ├── comment.ts
│   │   │   └── api.ts
│   │   │
│   │   ├── utils/                  # Utility functions
│   │   │   ├── cn.ts               # Class name utility
│   │   │   ├── date.ts             # Date formatting
│   │   │   ├── export.ts           # Export helpers
│   │   │   ├── import.ts           # Import parsers
│   │   │   ├── validation.ts       # Form validation
│   │   │   ├── keyboard.ts         # Keyboard shortcuts
│   │   │   ├── canvas.ts           # Canvas utilities
│   │   │   └── url.ts              # URL state helpers
│   │   │
│   │   ├── constants/              # Constants
│   │   │   ├── colors.ts
│   │   │   ├── shortcuts.ts
│   │   │   ├── node-types.ts
│   │   │   └── technologies.ts     # Tech catalog data
│   │   │
│   │   └── server/                 # Server-side code
│   │       ├── db/                 # Database
│   │       │   ├── client.ts       # Prisma client
│   │       │   ├── schema.prisma   # Prisma schema
│   │       │   └── migrations/
│   │       │
│   │       ├── services/           # Business logic
│   │       │   ├── auth.ts
│   │       │   ├── workspace.ts
│   │       │   ├── project.ts
│   │       │   ├── diagram.ts
│   │       │   ├── model.ts
│   │       │   ├── flow.ts
│   │       │   ├── version.ts
│   │       │   ├── comment.ts
│   │       │   ├── share.ts
│   │       │   └── export.ts
│   │       │
│   │       ├── middleware/         # Server middleware
│   │       │   ├── auth.ts
│   │       │   ├── rate-limit.ts
│   │       │   └── error.ts
│   │       │
│   │       └── utils/              # Server utilities
│   │           ├── jwt.ts
│   │           ├── email.ts
│   │           └── storage.ts
│   │
│   ├── routes/                     # SvelteKit routes
│   │   ├── +layout.svelte          # Root layout
│   │   ├── +layout.server.ts       # Root server layout
│   │   ├── +page.svelte            # Landing page
│   │   │
│   │   ├── (auth)/                 # Auth group (no layout)
│   │   │   ├── login/
│   │   │   │   └── +page.svelte
│   │   │   ├── register/
│   │   │   │   └── +page.svelte
│   │   │   ├── reset-password/
│   │   │   │   ├── +page.svelte
│   │   │   │   └── [token]/
│   │   │   │       └── +page.svelte
│   │   │   └── verify-email/
│   │   │       └── [token]/
│   │   │           └── +page.svelte
│   │   │
│   │   ├── (app)/                  # App group (authenticated)
│   │   │   ├── +layout.svelte      # App shell layout
│   │   │   ├── +layout.server.ts   # Auth check
│   │   │   │
│   │   │   ├── dashboard/
│   │   │   │   ├── +page.svelte
│   │   │   │   ├── projects/
│   │   │   │   │   └── +page.svelte
│   │   │   │   ├── templates/
│   │   │   │   │   └── +page.svelte
│   │   │   │   ├── activity/
│   │   │   │   │   └── +page.svelte
│   │   │   │   └── notifications/
│   │   │   │       └── +page.svelte
│   │   │   │
│   │   │   ├── project/
│   │   │   │   └── [projectId]/
│   │   │   │       ├── +layout.svelte
│   │   │   │       ├── +page.svelte        # Overview
│   │   │   │       ├── diagram/
│   │   │   │       │   └── [diagramId]/
│   │   │   │       │       └── +page.svelte # ⭐ Main editor
│   │   │   │       ├── model/
│   │   │   │       │   └── +page.svelte
│   │   │   │       ├── flows/
│   │   │   │       │   └── +page.svelte
│   │   │   │       ├── tags/
│   │   │   │       │   └── +page.svelte
│   │   │   │       ├── technologies/
│   │   │   │       │   └── +page.svelte
│   │   │   │       ├── versions/
│   │   │   │       │   └── +page.svelte
│   │   │   │       ├── comments/
│   │   │   │       │   └── +page.svelte
│   │   │   │       ├── settings/
│   │   │   │       │   └── +page.svelte
│   │   │   │       ├── sharing/
│   │   │   │       │   └── +page.svelte
│   │   │   │       ├── export/
│   │   │   │       │   └── +page.svelte
│   │   │   │       └── import/
│   │   │   │           └── +page.svelte
│   │   │   │
│   │   │   ├── workspace/
│   │   │   │   └── [workspaceId]/
│   │   │   │       ├── settings/
│   │   │   │       │   └── +page.svelte
│   │   │   │       ├── members/
│   │   │   │       │   └── +page.svelte
│   │   │   │       ├── teams/
│   │   │   │       │   └── +page.svelte
│   │   │   │       ├── billing/
│   │   │   │       │   └── +page.svelte
│   │   │   │       └── analytics/
│   │   │   │           └── +page.svelte
│   │   │   │
│   │   │   └── profile/
│   │   │       ├── +page.svelte
│   │   │       └── preferences/
│   │   │           ├── +page.svelte
│   │   │           └── shortcuts/
│   │   │               └── +page.svelte
│   │   │
│   │   ├── (onboarding)/
│   │   │   ├── welcome/
│   │   │   │   └── +page.svelte
│   │   │   └── onboarding/
│   │   │       ├── workspace/
│   │   │       │   └── +page.svelte
│   │   │       ├── template/
│   │   │       │   └── +page.svelte
│   │   │       └── tutorial/
│   │   │           └── +page.svelte
│   │   │
│   │   ├── share/
│   │   │   └── [linkId]/
│   │   │       └── +page.svelte
│   │   │
│   │   └── api/                    # API routes
│   │       ├── auth/
│   │       │   ├── login/
│   │       │   │   └── +server.ts
│   │       │   ├── register/
│   │       │   │   └── +server.ts
│   │       │   ├── logout/
│   │       │   │   └── +server.ts
│   │       │   └── [...oauth]/
│   │       │       └── +server.ts
│   │       │
│   │       ├── workspaces/
│   │       │   ├── +server.ts
│   │       │   └── [id]/
│   │       │       ├── +server.ts
│   │       │       └── members/
│   │       │           └── +server.ts
│   │       │
│   │       ├── projects/
│   │       │   ├── +server.ts
│   │       │   └── [id]/
│   │       │       ├── +server.ts
│   │       │       ├── diagrams/
│   │       │       │   └── +server.ts
│   │       │       ├── model/
│   │       │       │   └── +server.ts
│   │       │       ├── flows/
│   │       │       │   └── +server.ts
│   │       │       ├── versions/
│   │       │       │   └── +server.ts
│   │       │       └── export/
│   │       │           └── +server.ts
│   │       │
│   │       └── webhooks/
│   │           └── +server.ts
│   │
│   └── hooks.server.ts             # Server hooks
│
├── static/                         # Static assets
│   ├── favicon.ico
│   ├── icons/                      # Tech/object icons
│   └── fonts/
│
├── tests/                          # Tests
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── prisma/                         # Prisma (if at root)
│   └── schema.prisma
│
├── package.json
├── svelte.config.js
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 6.3 Data Models (Database Schema)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============ AUTH & USERS ============

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  passwordHash  String?
  name          String?
  avatarUrl     String?
  emailVerified DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relations
  accounts       Account[]
  sessions       Session[]
  memberships    WorkspaceMember[]
  teamMembers    TeamMember[]
  comments       Comment[]
  activities     Activity[]
  createdVersions Version[]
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

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
}

// ============ WORKSPACES ============

model Workspace {
  id          String   @id @default(cuid())
  name        String
  slug        String   @unique
  description String?
  logoUrl     String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Relations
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
}

model Team {
  id          String   @id @default(cuid())
  workspaceId String
  name        String
  description String?
  createdAt   DateTime @default(now())

  workspace   Workspace    @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  members     TeamMember[]
  ownedObjects ModelObject[] @relation("ObjectOwner")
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

enum Role {
  OWNER
  ADMIN
  EDITOR
  VIEWER
}

// ============ PROJECTS ============

model Project {
  id          String   @id @default(cuid())
  workspaceId String
  name        String
  description String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  archivedAt  DateTime?

  // Relations
  workspace    Workspace     @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  domains      Domain[]
  objects      ModelObject[]
  connections  Connection[]
  diagrams     Diagram[]
  flows        Flow[]
  tagGroups    TagGroup[]
  versions     Version[]
  drafts       Draft[]
  shareLinks   ShareLink[]
  comments     Comment[]
  activities   Activity[]
}

// ============ C4 MODEL ============

model Domain {
  id          String   @id @default(cuid())
  projectId   String
  parentId    String?
  name        String
  description String?
  order       Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  project  Project       @relation(fields: [projectId], references: [id], onDelete: Cascade)
  parent   Domain?       @relation("DomainHierarchy", fields: [parentId], references: [id])
  children Domain[]      @relation("DomainHierarchy")
  objects  ModelObject[]
}

model ModelObject {
  id                String       @id @default(cuid())
  projectId         String
  domainId          String?
  parentId          String?
  type              ObjectType
  name              String
  displayDescription String?
  detailedDescription String?
  iconUrl           String?
  status            ObjectStatus @default(LIVE)
  isExternal        Boolean      @default(false)
  ownerTeamId       String?
  metadata          Json?
  position          Json?        // {x, y} for diagram positioning
  createdAt         DateTime     @default(now())
  updatedAt         DateTime     @updatedAt

  // Relations
  project     Project       @relation(fields: [projectId], references: [id], onDelete: Cascade)
  domain      Domain?       @relation(fields: [domainId], references: [id])
  parent      ModelObject?  @relation("ObjectHierarchy", fields: [parentId], references: [id])
  children    ModelObject[] @relation("ObjectHierarchy")
  ownerTeam   Team?         @relation("ObjectOwner", fields: [ownerTeamId], references: [id])

  technologies   ObjectTechnology[]
  tags           ObjectTag[]
  links          ObjectLink[]

  outgoingConnections Connection[] @relation("ConnectionSource")
  incomingConnections Connection[] @relation("ConnectionTarget")

  diagramNodes   DiagramNode[]
  flowSteps      FlowStep[]
  comments       Comment[]

  @@unique([projectId, parentId, name])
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
  id       String @id @default(cuid())
  objectId String
  label    String
  url      String

  object ModelObject @relation(fields: [objectId], references: [id], onDelete: Cascade)
}

// ============ CONNECTIONS ============

model Connection {
  id          String         @id @default(cuid())
  projectId   String
  sourceId    String
  targetId    String
  label       String?
  description String?
  direction   Direction      @default(OUTGOING)
  lineStyle   LineStyle      @default(SOLID)
  technology  String?
  viaObjectId String?
  metadata    Json?
  createdAt   DateTime       @default(now())
  updatedAt   DateTime       @updatedAt

  project   Project     @relation(fields: [projectId], references: [id], onDelete: Cascade)
  source    ModelObject @relation("ConnectionSource", fields: [sourceId], references: [id], onDelete: Cascade)
  target    ModelObject @relation("ConnectionTarget", fields: [targetId], references: [id], onDelete: Cascade)

  diagramEdges DiagramEdge[]
  flowSteps    FlowStep[]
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
  id          String      @id @default(cuid())
  projectId   String
  parentObjectId String?  // The object this diagram visualizes internals of
  name        String
  description String?
  level       DiagramLevel
  viewport    Json?       // {x, y, zoom}
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt

  project      Project       @relation(fields: [projectId], references: [id], onDelete: Cascade)
  parentObject ModelObject?  @relation(fields: [parentObjectId], references: [id])

  nodes DiagramNode[]
  edges DiagramEdge[]
  flows Flow[]
}

enum DiagramLevel {
  CONTEXT    // Level 1
  CONTAINER  // Level 2
  COMPONENT  // Level 3
  CODE       // Level 4
  CUSTOM
}

model DiagramNode {
  id        String @id @default(cuid())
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
}

model DiagramEdge {
  id           String @id @default(cuid())
  diagramId    String
  connectionId String
  waypoints    Json?  // Array of {x, y} bendpoints
  style        Json?

  diagram    Diagram    @relation(fields: [diagramId], references: [id], onDelete: Cascade)
  connection Connection @relation(fields: [connectionId], references: [id], onDelete: Cascade)

  @@unique([diagramId, connectionId])
}

// ============ FLOWS ============

model Flow {
  id          String   @id @default(cuid())
  projectId   String
  diagramId   String?
  name        String
  description String?
  order       Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  project Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  diagram Diagram? @relation(fields: [diagramId], references: [id])

  steps FlowStep[]
}

model FlowStep {
  id           String       @id @default(cuid())
  flowId       String
  parentStepId String?      // For nested paths
  type         FlowStepType
  order        Int
  label        String?
  description  String?

  // For MESSAGE steps
  sourceObjectId String?
  targetObjectId String?
  connectionId   String?

  // For PATH steps
  pathName       String?

  metadata     Json?

  flow         Flow        @relation(fields: [flowId], references: [id], onDelete: Cascade)
  parentStep   FlowStep?   @relation("StepHierarchy", fields: [parentStepId], references: [id])
  childSteps   FlowStep[]  @relation("StepHierarchy")
  sourceObject ModelObject? @relation(fields: [sourceObjectId], references: [id])
  connection   Connection?  @relation(fields: [connectionId], references: [id])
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
  id        String   @id @default(cuid())
  projectId String
  name      String
  order     Int      @default(0)
  createdAt DateTime @default(now())

  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  tags    Tag[]

  @@unique([projectId, name])
}

model Tag {
  id       String @id @default(cuid())
  groupId  String
  name     String
  color    String
  order    Int    @default(0)

  group   TagGroup    @relation(fields: [groupId], references: [id], onDelete: Cascade)
  objects ObjectTag[]

  @@unique([groupId, name])
}

// ============ TECHNOLOGIES ============

model Technology {
  id          String  @id @default(cuid())
  name        String  @unique
  category    String
  description String?
  iconUrl     String?
  docUrl      String?
  isCustom    Boolean @default(false)
  projectId   String? // null for global, set for project-specific

  objects ObjectTechnology[]
}

// ============ VERSIONS ============

model Version {
  id          String   @id @default(cuid())
  projectId   String
  name        String
  description String?
  snapshot    Json     // Full model snapshot
  createdById String
  createdAt   DateTime @default(now())

  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  createdBy User    @relation(fields: [createdById], references: [id])
}

model Draft {
  id          String   @id @default(cuid())
  projectId   String
  name        String
  description String?
  baseVersionId String?
  changes     Json     // Delta from base
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
}

// ============ SHARING ============

model ShareLink {
  id          String    @id @default(cuid())
  projectId   String
  diagramId   String?
  flowId      String?
  token       String    @unique @default(cuid())
  password    String?
  expiresAt   DateTime?
  viewState   Json?     // Captured viewport, selection, etc.
  accessCount Int       @default(0)
  createdAt   DateTime  @default(now())

  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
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
  content   String
  resolved  Boolean     @default(false)
  createdAt DateTime    @default(now())
  updatedAt DateTime    @updatedAt

  project  Project      @relation(fields: [projectId], references: [id], onDelete: Cascade)
  object   ModelObject? @relation(fields: [objectId], references: [id], onDelete: Cascade)
  author   User         @relation(fields: [authorId], references: [id])
  parent   Comment?     @relation("CommentThread", fields: [parentId], references: [id])
  replies  Comment[]    @relation("CommentThread")
}

enum CommentType {
  COMMENT
  QUESTION
  ISSUE
  IDEA
}

// ============ ACTIVITY ============

model Activity {
  id        String       @id @default(cuid())
  projectId String
  userId    String
  type      ActivityType
  entityType String
  entityId   String
  metadata  Json?
  createdAt DateTime     @default(now())

  project Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  user    User    @relation(fields: [userId], references: [id])
}

enum ActivityType {
  CREATED
  UPDATED
  DELETED
  COMMENTED
  SHARED
  VERSIONED
}
```

## 6.4 Technology Stack Summary

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | SvelteKit 2.x | Full-stack framework |
| **UI Library** | SvelteFlow | Node-based diagrams |
| **Styling** | Tailwind CSS | Utility-first CSS |
| **State** | Svelte stores | Reactive state management |
| **Backend** | SvelteKit API routes | REST API |
| **ORM** | Prisma | Database access |
| **Database** | PostgreSQL | Primary data store |
| **Cache** | Redis | Sessions, real-time, cache |
| **Auth** | Lucia Auth / Auth.js | Authentication |
| **Real-time** | Socket.io / Partykit | Collaboration |
| **Storage** | S3 / Cloudflare R2 | File storage |
| **Search** | PostgreSQL FTS / Meilisearch | Full-text search |
| **Email** | Resend / SendGrid | Transactional email |
| **Deployment** | Vercel / Railway / Fly.io | Hosting |
| **Testing** | Vitest + Playwright | Unit & E2E tests |

---

# 7. IMPLEMENTATION ROADMAP

## Phase 1: Foundation (MVP)
- [ ] Project setup (SvelteKit, Tailwind, Prisma)
- [ ] Authentication (login, register, OAuth)
- [ ] Basic workspace & project CRUD
- [ ] C4 node components (System, Container, Component)
- [ ] Basic canvas with SvelteFlow
- [ ] Connections between nodes
- [ ] Simple properties panel
- [ ] JSON export/import
- [ ] Local persistence

## Phase 2: Core Features
- [ ] Multi-level drill-down navigation
- [ ] Breadcrumb navigation
- [ ] Flows (basic steps, playback)
- [ ] Tags and filtering
- [ ] Basic collaboration (share links)
- [ ] PNG/SVG export
- [ ] Search functionality

## Phase 3: Collaboration
- [ ] Real-time presence
- [ ] Real-time sync
- [ ] Comments
- [ ] Version history
- [ ] Drafts/branches

## Phase 4: Polish & Scale
- [ ] Advanced flows (paths, sub-flows)
- [ ] Technology catalog
- [ ] Advanced export (PDF, Mermaid, PlantUML)
- [ ] Import from other tools
- [ ] API access
- [ ] Analytics
- [ ] Performance optimization

---

*Document Version: 1.0*
*Last Updated: 2024*
