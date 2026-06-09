# Detailed User Stories

## EPIC 1: AUTHENTICATION & USER MANAGEMENT

### US-001: User Registration with Email
**As a** new user
**I want to** create an account using my email
**So that** I can access the platform and save my work

**Priority:** P0 (Critical)
**Story Points:** 5

**Acceptance Criteria:**
1. Registration form displays with fields:
   - Full name (required, 2-100 chars)
   - Email (required, valid format)
   - Password (required, min 8 chars, 1 uppercase, 1 number)
   - Confirm password (must match)
   - Terms acceptance checkbox (required)
2. Real-time validation shows errors inline
3. Submit button disabled until form valid
4. On submit:
   - Show loading state
   - Create user account
   - Send verification email
   - Redirect to "check your email" page
5. If email exists, show error "Email already registered"
6. Password strength indicator shown
7. "Already have account?" link to login

**Technical Notes:**
- Use Lucia Auth or Auth.js for authentication
- Hash passwords with bcrypt (cost factor 12)
- Store verification token with 24h expiry
- Rate limit: 5 registration attempts per IP per hour

**UI Components:**
- `<RegisterForm>`
- `<PasswordStrengthIndicator>`
- `<FormField>` with validation
- `<Button>` with loading state

---

### US-002: User Registration with OAuth
**As a** new user
**I want to** sign up using Google or GitHub
**So that** I can quickly create an account without a new password

**Priority:** P0 (Critical)
**Story Points:** 5

**Acceptance Criteria:**
1. OAuth buttons displayed:
   - "Continue with Google" (Google icon)
   - "Continue with GitHub" (GitHub icon)
2. Click initiates OAuth flow
3. After OAuth success:
   - If new user: Create account, redirect to onboarding
   - If existing user: Log in, redirect to dashboard
4. Handle OAuth errors gracefully:
   - User denied access
   - Provider unavailable
   - Email already linked to different provider
5. Profile picture fetched from provider
6. Email marked as verified (trusted from provider)

**Technical Notes:**
- Implement OAuth 2.0 with PKCE
- Store refresh tokens securely (encrypted)
- Support account linking (multiple providers per user)

---

### US-003: Email Verification
**As a** registered user
**I want to** verify my email address
**So that** I can fully access the platform

**Priority:** P0 (Critical)
**Story Points:** 3

**Acceptance Criteria:**
1. Verification email contains:
   - Welcome message with user's name
   - "Verify Email" button with link
   - Link valid for 24 hours
   - Plain text version included
2. Clicking link:
   - Valid: Mark email verified, redirect to dashboard with success toast
   - Expired: Show "Link expired" with resend option
   - Invalid: Show "Invalid link" with support contact
3. Resend verification:
   - Available from "check email" page
   - Rate limited (1 per minute, 5 per hour)
4. Unverified users:
   - Can access limited features
   - See banner prompting verification
   - Cannot create workspaces

**Email Template:**
```
Subject: Verify your email for [App Name]

Hi {name},

Welcome to [App Name]! Please verify your email to get started.

[Verify Email Button]

This link expires in 24 hours.

If you didn't create this account, you can safely ignore this email.

Thanks,
The [App Name] Team
```

---

### US-004: User Login
**As a** registered user
**I want to** log into my account
**So that** I can access my diagrams and workspaces

**Priority:** P0 (Critical)
**Story Points:** 3

**Acceptance Criteria:**
1. Login form displays with fields:
   - Email (required)
   - Password (required)
   - "Remember me" checkbox
2. On submit:
   - Validate credentials
   - Success: Create session, redirect to dashboard
   - Failure: Show "Invalid email or password"
3. "Forgot password?" link visible
4. OAuth buttons below form
5. "Create account" link for new users
6. Remember me:
   - Checked: Session expires in 30 days
   - Unchecked: Session expires in 24 hours
7. Rate limiting: 5 failed attempts triggers 15-min lockout
8. Show lockout countdown if locked

**Security Measures:**
- Constant-time password comparison
- Log failed attempts with IP
- Send email on login from new device
- Support 2FA (future enhancement)

---

### US-005: Password Reset
**As a** user who forgot my password
**I want to** reset my password
**So that** I can regain access to my account

**Priority:** P0 (Critical)
**Story Points:** 3

**Acceptance Criteria:**
1. "Forgot password" page with email input
2. On submit:
   - Always show "If email exists, we sent reset instructions"
   - Send reset email if account exists
   - Don't reveal if email exists (security)
3. Reset email contains:
   - Reset link valid for 1 hour
   - Security notice about not sharing
4. Reset password page:
   - New password field
   - Confirm password field
   - Password requirements displayed
   - Submit creates new password
5. After reset:
   - Invalidate all other sessions
   - Log user in
   - Redirect to dashboard
   - Send confirmation email

---

### US-006: User Logout
**As a** logged-in user
**I want to** securely log out
**So that** my account is protected

**Priority:** P0 (Critical)
**Story Points:** 2

**Acceptance Criteria:**
1. Logout option in user dropdown menu
2. On logout:
   - Clear session cookie
   - Clear local storage auth data
   - Redirect to landing page
   - Show "You've been logged out" toast
3. "Log out everywhere" option:
   - Invalidate all sessions
   - Useful if device compromised

---

### US-007: User Profile Management
**As a** user
**I want to** manage my profile information
**So that** teammates can identify me

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Profile page accessible from user menu
2. Editable fields:
   - Profile picture (upload or remove)
   - Full name
   - Display name (optional, used in app)
   - Job title (optional)
   - Timezone
3. Read-only fields:
   - Email (change requires verification)
   - Account created date
   - Last login
4. Image upload:
   - Max 5MB
   - Formats: JPG, PNG, GIF
   - Cropping tool
   - Generates multiple sizes

---

### US-008: Change Email
**As a** user
**I want to** change my email address
**So that** I can update my contact information

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. "Change email" button in profile
2. Requires current password confirmation
3. New email must be unique
4. Verification sent to new email
5. Old email notified of change request
6. Email updated only after new email verified
7. Option to cancel pending change

---

### US-009: Change Password
**As a** user
**I want to** change my password
**So that** I can keep my account secure

**Priority:** P1 (High)
**Story Points:** 2

**Acceptance Criteria:**
1. "Change password" in security settings
2. Fields:
   - Current password
   - New password
   - Confirm new password
3. Password requirements enforced
4. On success:
   - Update password
   - Option to log out other sessions
   - Confirmation email sent

---

### US-010: Delete Account
**As a** user
**I want to** delete my account
**So that** I can remove my data from the platform

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. "Delete account" in danger zone
2. Warning about:
   - All data will be deleted
   - This cannot be undone
   - Workspace ownership must be transferred first
3. Requires password confirmation
4. Type "DELETE" to confirm
5. 30-day grace period:
   - Account deactivated immediately
   - Can reactivate by logging in
   - Permanently deleted after 30 days
6. Confirmation email sent
7. Cannot delete if sole owner of workspace with members

---

## EPIC 2: WORKSPACE MANAGEMENT

### US-020: Create Workspace
**As a** user
**I want to** create a new workspace
**So that** I can organize my architecture projects

**Priority:** P0 (Critical)
**Story Points:** 3

**Acceptance Criteria:**
1. "New Workspace" button in workspace switcher
2. Creation form:
   - Workspace name (required, 3-50 chars)
   - URL slug (auto-generated, editable)
   - Description (optional)
3. Slug validation:
   - Lowercase, alphanumeric, hyphens
   - Unique across platform
   - Reserved words blocked (admin, api, etc.)
4. Creator becomes Owner
5. Redirect to new workspace dashboard
6. Free tier: Max 2 workspaces per user

**Data Model:**
```typescript
{
  id: "ws_abc123",
  name: "Acme Corp",
  slug: "acme-corp",
  description: "Architecture diagrams for Acme",
  createdAt: "2024-01-15T...",
  plan: "free"
}
```

---

### US-021: Workspace Settings
**As a** workspace admin
**I want to** configure workspace settings
**So that** I can customize the workspace

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Settings page with sections:
   - General (name, description, logo)
   - Appearance (default theme)
   - Defaults (new project settings)
   - Danger zone (delete workspace)
2. Logo upload:
   - Max 2MB, square recommended
   - Shows in workspace header
3. Changes save immediately (autosave)
4. Success toast on save

---

### US-022: Invite Team Members
**As a** workspace admin
**I want to** invite team members
**So that** we can collaborate on diagrams

**Priority:** P0 (Critical)
**Story Points:** 5

**Acceptance Criteria:**
1. "Invite Members" button in workspace
2. Invite methods:
   - By email (single or bulk)
   - By shareable link (with expiry)
3. Email invite form:
   - Email address(es) - comma or newline separated
   - Role selection (Admin, Editor, Viewer)
   - Personal message (optional)
4. Invite email contains:
   - Inviter's name
   - Workspace name
   - Accept button
   - Decline link
5. Pending invites list:
   - Shows email, role, sent date
   - Resend option
   - Revoke option
6. Link invite:
   - Generate unique URL
   - Set role for joiners
   - Optional: limit uses
   - Optional: expiration date

**Invite Email:**
```
Subject: {Inviter} invited you to {Workspace} on [App Name]

Hi,

{Inviter} has invited you to collaborate on "{Workspace}" in [App Name].

[Accept Invitation Button]

Your role: {Role}

Message from {Inviter}:
"{Personal message}"

If you don't want to join, you can ignore this email.
```

---

### US-023: Manage Member Roles
**As a** workspace admin
**I want to** manage member roles
**So that** I can control access levels

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Members list shows:
   - Avatar, name, email
   - Role badge
   - Join date
   - Last active
2. Actions per member:
   - Change role (dropdown)
   - Remove from workspace
3. Role hierarchy:
   - Owner > Admin > Editor > Viewer
   - Can only manage users of lower role
4. Owner restrictions:
   - Cannot change own role
   - Cannot remove self
   - Must transfer ownership first
5. Removal confirmation with name input
6. Removed users notified by email

**Role Permissions Matrix:**
| Permission | Owner | Admin | Editor | Viewer |
|------------|-------|-------|--------|--------|
| Delete workspace | ✓ | - | - | - |
| Transfer ownership | ✓ | - | - | - |
| Manage billing | ✓ | ✓ | - | - |
| Invite members | ✓ | ✓ | - | - |
| Remove members | ✓ | ✓ | - | - |
| Change roles | ✓ | ✓* | - | - |
| Create projects | ✓ | ✓ | ✓ | - |
| Edit diagrams | ✓ | ✓ | ✓ | - |
| View diagrams | ✓ | ✓ | ✓ | ✓ |
| Comment | ✓ | ✓ | ✓ | ✓ |

*Admins can only manage Editors and Viewers

---

### US-024: Transfer Workspace Ownership
**As a** workspace owner
**I want to** transfer ownership
**So that** someone else can manage the workspace

**Priority:** P2 (Medium)
**Story Points:** 2

**Acceptance Criteria:**
1. "Transfer ownership" in danger zone
2. Select new owner from admins only
3. Confirmation with password
4. Previous owner becomes Admin
5. Both users notified by email
6. Ownership transfer logged

---

### US-025: Leave Workspace
**As a** workspace member
**I want to** leave a workspace
**So that** I no longer have access

**Priority:** P2 (Medium)
**Story Points:** 2

**Acceptance Criteria:**
1. "Leave workspace" option for non-owners
2. Confirmation dialog
3. Warning if only admin (suggest promoting someone)
4. Remove from all teams in workspace
5. Remove access immediately
6. Redirect to personal dashboard

---

### US-026: Delete Workspace
**As a** workspace owner
**I want to** delete the workspace
**So that** all data is removed

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. "Delete workspace" in danger zone
2. Warning about:
   - All projects deleted
   - All members removed
   - Cannot be undone
3. Type workspace name to confirm
4. Require password
5. Scheduled deletion:
   - Immediate soft delete
   - 30-day recovery window
   - Permanent after 30 days
6. All members notified

---

## EPIC 3: PROJECT MANAGEMENT

### US-030: Create Project
**As a** workspace member (Editor+)
**I want to** create a new project
**So that** I can document an architecture

**Priority:** P0 (Critical)
**Story Points:** 3

**Acceptance Criteria:**
1. "New Project" button on dashboard
2. Creation dialog:
   - Project name (required, 3-100 chars)
   - Description (optional)
   - Start from: Blank / Template
3. If template selected:
   - Show template picker
   - Preview template
   - Create with template content
4. On create:
   - Project created with default context diagram
   - Redirect to diagram editor
5. Free tier: Max 2 projects per workspace

---

### US-031: Project From Template
**As a** user creating a project
**I want to** start from a template
**So that** I have a structure to build upon

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Template gallery shows:
   - Thumbnail preview
   - Name and description
   - Category tags
   - Complexity level
2. Categories:
   - Microservices
   - Monolith
   - Event-driven
   - Serverless
   - Mobile app
   - SaaS
3. Click template to preview:
   - Full-size diagram preview
   - List of included objects
   - Description of use case
4. "Use Template" creates project with:
   - All objects from template
   - All connections
   - Sample flows (if any)
   - README with guidance

---

### US-032: Project Settings
**As a** project editor
**I want to** configure project settings
**So that** I can customize the project

**Priority:** P1 (High)
**Story Points:** 2

**Acceptance Criteria:**
1. Settings page sections:
   - General (name, description)
   - Default diagram (landing diagram)
   - Danger zone (archive, delete)
2. Project thumbnail auto-generated from default diagram
3. Archive option:
   - Removes from active list
   - Still accessible via archived filter
   - Can unarchive anytime

---

### US-033: Delete Project
**As a** project editor
**I want to** delete a project
**So that** I can remove unwanted projects

**Priority:** P2 (Medium)
**Story Points:** 2

**Acceptance Criteria:**
1. Delete in danger zone
2. Warning about permanent deletion
3. Type project name to confirm
4. Move to trash (30-day recovery)
5. Permanent delete after 30 days
6. Admins can permanently delete from trash

---

### US-034: Duplicate Project
**As a** project editor
**I want to** duplicate a project
**So that** I can create variations

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. "Duplicate" action on project
2. Dialog for new name (default: "{Name} (Copy)")
3. Choose what to copy:
   - Model objects ✓ (always)
   - Diagram layouts ✓ (default)
   - Flows ☐ (optional)
   - Tags ☐ (optional)
   - Versions ☐ (optional)
4. New project created with copied content
5. New IDs generated for all elements

---

## EPIC 4: DIAGRAM EDITING

### US-040: Create Model Object
**As a** diagram editor
**I want to** create a new model object
**So that** I can represent system elements

**Priority:** P0 (Critical)
**Story Points:** 5

**Acceptance Criteria:**
1. Creation methods:
   - Toolbar: Click type, click canvas
   - Double-click: Opens type picker at location
   - Keyboard: Press shortcut, click location
   - Drag from library panel
2. Type picker shows:
   - Icons for each type
   - Type name
   - Brief description
3. Object created with:
   - Default name ("{Type} 1", "{Type} 2", etc.)
   - Default size
   - Default style for type
   - Centered at click location
4. Name immediately editable (inline)
5. Properties panel opens
6. Undo creates/removes object

**Keyboard Shortcuts:**
| Key | Object Type |
|-----|-------------|
| A | Actor |
| S | System |
| C | Container |
| P | Component |
| G | Group |
| D | Data Store |

---

### US-041: Edit Object Properties
**As a** diagram editor
**I want to** edit object properties
**So that** I can document elements accurately

**Priority:** P0 (Critical)
**Story Points:** 5

**Acceptance Criteria:**
1. Properties panel shows when object selected
2. Sections:
   - **Basic**: Name, display description, detailed description
   - **Classification**: Type, status, external flag
   - **Organization**: Domain, owner
   - **Technology**: Tech stack
   - **Links**: External URLs
   - **Tags**: Applied tags
3. Inline editing:
   - Double-click name on node to edit
   - Press Enter to save, Escape to cancel
4. Changes auto-save (debounced 500ms)
5. Validation errors shown inline
6. Markdown preview for detailed description

---

### US-042: Delete Object
**As a** diagram editor
**I want to** delete objects
**So that** I can remove unwanted elements

**Priority:** P0 (Critical)
**Story Points:** 2

**Acceptance Criteria:**
1. Delete methods:
   - Select + Delete key
   - Select + Backspace
   - Context menu > Delete
2. If object has connections:
   - Show confirmation: "This will also delete X connections"
3. If object has children:
   - Show confirmation: "This will also delete X children"
4. Multi-delete supported
5. Undo restores object and connections
6. Object removed from all diagrams

---

### US-043: Move Objects on Canvas
**As a** diagram editor
**I want to** reposition objects
**So that** I can organize the diagram layout

**Priority:** P0 (Critical)
**Story Points:** 3

**Acceptance Criteria:**
1. Drag to move
2. Multi-select drag moves all selected
3. Arrow keys nudge (1px, Shift+Arrow = 10px)
4. Snap to grid (if enabled)
5. Alignment guides appear when near other objects
6. Connected edges update automatically
7. Undo restores position
8. Position saved to diagram (not model)

---

### US-044: Create Connection
**As a** diagram editor
**I want to** create connections between objects
**So that** I can show relationships

**Priority:** P0 (Critical)
**Story Points:** 5

**Acceptance Criteria:**
1. Connection methods:
   - Drag from source handle to target handle
   - Click source handle, click target handle
   - Select two objects, press 'L' (link)
2. During drag:
   - Line follows cursor
   - Valid targets highlight
   - Invalid targets dimmed
3. On create:
   - Connection appears
   - Label prompt dialog (optional)
   - If label entered, shows on edge
4. Validation:
   - Prevent duplicate connections
   - Prevent invalid type combinations
   - Self-connections optional (configurable)

---

### US-045: Edit Connection
**As a** diagram editor
**I want to** edit connection properties
**So that** I can document relationships

**Priority:** P0 (Critical)
**Story Points:** 3

**Acceptance Criteria:**
1. Click edge to select
2. Properties panel shows:
   - Label
   - Description
   - Direction (outgoing, bidirectional, none)
   - Line style (solid, dashed, dotted)
   - Technology/protocol
3. Double-click edge to edit label inline
4. Edge path editable:
   - Double-click to add waypoint
   - Drag waypoint to adjust
   - Double-click waypoint to remove

---

### US-046: Delete Connection
**As a** diagram editor
**I want to** delete connections
**So that** I can remove relationships

**Priority:** P0 (Critical)
**Story Points:** 1

**Acceptance Criteria:**
1. Select edge + Delete
2. No confirmation (simple undo)
3. Multi-select delete supported
4. Undo restores edge

---

### US-047: Copy/Paste Objects
**As a** diagram editor
**I want to** copy and paste objects
**So that** I can reuse elements

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Copy: Ctrl+C (selected objects)
2. Cut: Ctrl+X (selected objects)
3. Paste: Ctrl+V
4. Paste behavior:
   - Creates new objects
   - New unique IDs
   - Names appended with "(Copy)"
   - Offset position (+20, +20)
   - Internal connections preserved
5. Cross-diagram paste:
   - Same project: Full paste
   - Different project: Objects only (no tags)
6. Clipboard persists in session

---

### US-048: Undo/Redo
**As a** diagram editor
**I want to** undo and redo changes
**So that** I can correct mistakes

**Priority:** P0 (Critical)
**Story Points:** 3

**Acceptance Criteria:**
1. Undo: Ctrl+Z
2. Redo: Ctrl+Y or Ctrl+Shift+Z
3. Undo/redo buttons in toolbar
4. Supported actions:
   - Create/delete objects
   - Create/delete connections
   - Move objects
   - Property changes
   - Style changes
5. History limit: 100 actions
6. Batch rapid changes (typing, dragging)
7. History tooltip shows action description
8. History cleared on diagram switch

---

### US-049: Multi-Select and Bulk Operations
**As a** diagram editor
**I want to** select multiple objects
**So that** I can perform bulk operations

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Selection methods:
   - Click + drag (box select)
   - Ctrl + click (add to selection)
   - Ctrl + A (select all)
2. Selection indicator:
   - Count shown in status bar
   - Bounding box around selection
3. Bulk operations:
   - Move (drag or arrow keys)
   - Delete
   - Copy/cut
   - Align
   - Change status
   - Apply tags
4. Properties panel shows:
   - "N objects selected"
   - Common property editors
   - Changes apply to all

---

### US-050: Canvas Navigation
**As a** diagram viewer
**I want to** navigate the canvas
**So that** I can explore the diagram

**Priority:** P0 (Critical)
**Story Points:** 3

**Acceptance Criteria:**
1. Pan:
   - Middle mouse drag
   - Space + left drag
   - Touch: two-finger drag
2. Zoom:
   - Scroll wheel (zoom to cursor)
   - Ctrl + scroll (slower)
   - Pinch gesture
3. Controls:
   - + / - buttons
   - Fit to view button
   - Zoom percentage dropdown
4. Minimap:
   - Shows viewport rectangle
   - Click to jump
   - Drag rectangle to pan
5. Zoom limits: 10% - 400%

---

## EPIC 5: FLOWS

### US-060: Create Flow
**As a** diagram editor
**I want to** create a flow
**So that** I can document use cases

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. "New Flow" button in flows panel
2. Creation dialog:
   - Flow name (required)
   - Description (optional)
   - Associated diagram (optional)
3. Empty flow created
4. Flow editor opens
5. Can add steps immediately

---

### US-061: Add Flow Steps
**As a** flow editor
**I want to** add steps to a flow
**So that** I can document the sequence

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. Step types available:
   - Introduction
   - Message (object → object)
   - Process (single object)
   - Alternate path (branching)
   - Parallel path (concurrent)
   - Sub-flow reference
   - Information note
   - Conclusion
2. Add step:
   - Click "+ Add Step"
   - Select type
   - Configure properties
3. Message step:
   - Pick source object
   - Pick target object
   - Enter label
   - Optional: select existing connection
4. Steps shown in timeline view
5. Drag to reorder

---

### US-062: Edit Flow Step
**As a** flow editor
**I want to** edit flow steps
**So that** I can refine the documentation

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Click step to select
2. Edit panel shows:
   - Step type (read-only after creation)
   - Label
   - Description
   - Type-specific fields
3. Delete step with button or Delete key
4. Duplicate step option
5. Changes preview immediately

---

### US-063: Play Flow
**As a** diagram viewer
**I want to** play through a flow
**So that** I can understand the sequence

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. Select flow from list
2. "Play" button starts playback
3. Playback controls:
   - Play/Pause
   - Previous/Next step
   - Speed selector (0.5x, 1x, 2x)
   - Progress bar
4. Visual effects:
   - Current step highlighted
   - Inactive objects dimmed
   - Connection animated
   - Description panel shows step info
5. Keyboard controls:
   - Space: play/pause
   - Arrow left/right: prev/next
   - Escape: exit playback

---

### US-064: Create Alternate Path
**As a** flow editor
**I want to** create branching paths
**So that** I can show conditional logic

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. Add "Alternate Path" step
2. Define condition question
3. Add 2+ path options:
   - Path name
   - Condition label
4. Add steps to each path
5. During playback:
   - Show path options
   - User selects path
   - Or auto-play default path

---

### US-065: Share Flow
**As a** project member
**I want to** share a flow
**So that** stakeholders can view it

**Priority:** P2 (Medium)
**Story Points:** 2

**Acceptance Criteria:**
1. "Share Flow" button
2. Options:
   - Share as part of project link
   - Share flow directly (auto-play)
3. Link includes:
   - Diagram context
   - Flow auto-starts
   - Step parameter (optional)

---

## EPIC 6: VERSION CONTROL

### US-070: Create Version
**As a** project editor
**I want to** create a named version
**So that** I can capture milestones

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. "Create Version" button
2. Dialog:
   - Version name (e.g., "v1.0", "Q1 Release")
   - Description (what changed)
3. Snapshot includes:
   - All model objects
   - All connections
   - All diagrams
   - All flows
   - All tags
4. Version appears in timeline
5. Auto-save current changes first

---

### US-071: View Version History
**As a** project member
**I want to** view version history
**So that** I can see evolution

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Version timeline in sidebar
2. Each version shows:
   - Name
   - Created date
   - Created by
   - Description preview
3. Click version to preview
4. Preview is read-only
5. "Current" indicator on latest

---

### US-072: Compare Versions
**As a** project member
**I want to** compare versions
**So that** I can see what changed

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. "Compare" with two version slots
2. Comparison view:
   - Side-by-side diagrams
   - Diff highlighting:
     - Green: Added objects
     - Red: Removed objects
     - Yellow: Modified objects
3. Change list:
   - Objects added/removed/modified
   - Connections added/removed
   - Property changes
4. Can switch to different diagrams

---

### US-073: Restore Version
**As a** project editor
**I want to** restore a version
**So that** I can revert changes

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. "Restore" button on version
2. Confirmation dialog:
   - Warning about overwriting current
   - Suggest creating version first
3. On restore:
   - Create version of current (auto)
   - Replace with selected version
   - Notify collaborators
4. Restore logged in activity

---

### US-074: Create Draft
**As a** project editor
**I want to** create a draft
**So that** I can work in isolation

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. "New Draft" creates branch
2. Draft properties:
   - Name
   - Description
   - Base version
3. Switch between draft and main
4. Draft indicator in header
5. Changes in draft don't affect main
6. Others can view draft (read-only by default)

---

### US-075: Merge Draft
**As a** project editor
**I want to** merge a draft
**So that** I can apply changes to main

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. "Merge Draft" button
2. Preview changes:
   - Objects added/modified/deleted
   - Connections changed
3. Conflict resolution:
   - If main changed since draft created
   - Side-by-side comparison
   - Choose which changes to keep
4. On merge:
   - Apply changes to main
   - Create version automatically
   - Archive draft
5. Reject draft option (discard)

---

## EPIC 7: COLLABORATION

### US-080: Real-time Presence
**As a** team member
**I want to** see who else is viewing
**So that** I know about concurrent activity

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. Active users shown:
   - Avatars in header
   - Maximum 5 visible + "+N"
   - Tooltip shows all names
2. On canvas:
   - Other users' cursors visible
   - Cursor has user's name/color
   - Cursor fades after inactivity
3. Selection indicators:
   - See what others have selected
   - Colored border matches user
4. User list panel:
   - All active users
   - "Following" option
   - "Bring here" to sync view

---

### US-081: Real-time Sync
**As a** team member
**I want to** see changes in real-time
**So that** I stay synchronized

**Priority:** P1 (High)
**Story Points:** 8

**Acceptance Criteria:**
1. Changes propagate immediately:
   - Object create/update/delete
   - Connection changes
   - Property changes
2. Conflict handling:
   - Last write wins (simple)
   - Or operational transform (complex)
3. Offline support:
   - Local changes queued
   - Sync when reconnected
   - Conflict resolution UI
4. Sync indicator:
   - "Synced" / "Syncing..." / "Offline"

---

### US-082: Add Comment
**As a** team member
**I want to** add comments
**So that** I can discuss and ask questions

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Comment on object:
   - Right-click > "Add Comment"
   - Comment icon on object
2. Comment types:
   - Question (❓)
   - Issue (⚠️)
   - Idea (💡)
   - General (💬)
3. Comment editor:
   - Rich text (basic)
   - @mention teammates
   - Attach image (optional)
4. Comment indicator:
   - Badge on object
   - Number of comments
   - Unread indicator

---

### US-083: Reply to Comment
**As a** team member
**I want to** reply to comments
**So that** I can continue discussions

**Priority:** P1 (High)
**Story Points:** 2

**Acceptance Criteria:**
1. Thread view for comments
2. Reply input at bottom
3. @mentions in replies
4. Notification to participants
5. Collapse/expand thread

---

### US-084: Resolve Comment
**As a** team member
**I want to** resolve comments
**So that** I can track completion

**Priority:** P1 (High)
**Story Points:** 2

**Acceptance Criteria:**
1. "Resolve" button on comment
2. Resolved state:
   - Visual change (strikethrough/dimmed)
   - Moves to "Resolved" tab
3. Can unresolve
4. Resolved comments hideable
5. Resolution attribution (who, when)

---

### US-085: Comment Notifications
**As a** team member
**I want to** receive notifications
**So that** I stay informed

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Notifications for:
   - New comment on my object
   - Reply to my comment
   - @mention
   - Comment resolved
2. In-app notifications:
   - Bell icon with count
   - Notification panel
   - Click to navigate
3. Email notifications:
   - Configurable frequency
   - Daily digest option
   - Instant for mentions

---

## EPIC 8: SHARING & EXPORT

### US-090: Create Share Link
**As a** project editor
**I want to** create a share link
**So that** I can share with stakeholders

**Priority:** P0 (Critical)
**Story Points:** 3

**Acceptance Criteria:**
1. "Share" button opens dialog
2. Link options:
   - View only (default)
   - Password protection (Pro)
   - Expiration date (Pro)
3. Scope options:
   - Entire project
   - Specific diagram
   - Specific flow
4. Copy link button
5. Link preserves:
   - Current view/zoom
   - Selected flow (if any)
   - Active tags

---

### US-091: Embed Diagram
**As a** project editor
**I want to** embed diagrams
**So that** I can include in documentation

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. "Embed" tab in share dialog
2. Options:
   - Size (responsive, fixed)
   - Theme (light, dark, auto)
   - Interactive (pan/zoom) or static
3. Code generated:
   - iframe HTML
   - Markdown (for supported platforms)
4. Preview in dialog
5. Works in:
   - Confluence
   - Notion
   - README files
   - Websites

---

### US-092: Export as Image
**As a** project member
**I want to** export as image
**So that** I can use in presentations

**Priority:** P0 (Critical)
**Story Points:** 3

**Acceptance Criteria:**
1. Export button > Image
2. Format options:
   - PNG (raster)
   - SVG (vector)
3. Settings:
   - Theme (light/dark)
   - Scale (1x, 2x, 3x)
   - Include title
   - Transparent background (PNG)
4. Scope:
   - Visible area
   - Entire diagram
   - Selection only
5. Download triggered

---

### US-093: Export as PDF
**As a** project member
**I want to** export as PDF
**So that** I can share documentation

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Export button > PDF
2. Options:
   - Single diagram
   - All diagrams
   - Include object details
   - Include flows
3. Layout:
   - Orientation (portrait/landscape)
   - Page size (A4, Letter)
4. Generated PDF includes:
   - Title page
   - Table of contents
   - Diagrams (one per page)
   - Object appendix (if selected)
5. Download triggered

---

### US-094: Export Model Data
**As a** project admin
**I want to** export model data
**So that** I can backup or migrate

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Export button > Data
2. Formats:
   - JSON (complete)
   - CSV (objects + connections)
3. JSON includes:
   - All model objects
   - All connections
   - All diagrams (layouts)
   - All flows
   - All tags
   - Version metadata
4. CSV includes:
   - objects.csv
   - connections.csv
5. Download as .zip if multiple files

---

### US-095: Import Model Data
**As a** project editor
**I want to** import data
**So that** I can load existing models

**Priority:** P2 (Medium)
**Story Points:** 5

**Acceptance Criteria:**
1. Import button in project
2. Supported formats:
   - JSON (our format)
   - CSV (objects + connections)
   - Structurizr DSL
   - PlantUML (partial)
3. Import wizard:
   - Upload file
   - Parse and validate
   - Preview objects/connections
   - Map/resolve conflicts
   - Choose merge or replace
4. Import report:
   - Objects imported
   - Errors/warnings
   - Manual fixes needed

---

## EPIC 9: SEARCH & NAVIGATION

### US-100: Global Search
**As a** project member
**I want to** search across the model
**So that** I can find specific elements

**Priority:** P0 (Critical)
**Story Points:** 5

**Acceptance Criteria:**
1. Search box in header
2. Keyboard shortcut: Ctrl+K
3. Search indexes:
   - Object names
   - Descriptions
   - Technologies
   - Tags
   - Connection labels
4. Results grouped:
   - Objects (by type)
   - Diagrams
   - Flows
5. Click result to navigate
6. Recent searches saved
7. Search as you type (debounced)

---

### US-101: Command Palette
**As a** power user
**I want to** use a command palette
**So that** I can work efficiently

**Priority:** P1 (High)
**Story Points:** 5

**Acceptance Criteria:**
1. Open: Ctrl+K or Ctrl+P
2. Modes:
   - Search (default): Find objects
   - Commands (>): Execute actions
   - Navigation (@): Jump to diagram
3. Commands include:
   - Create object
   - Create flow
   - Export diagram
   - Toggle theme
   - Open settings
4. Keyboard navigation
5. Most used commands first

---

### US-102: Filter by Type
**As a** diagram viewer
**I want to** filter objects by type
**So that** I can focus on specific elements

**Priority:** P1 (High)
**Story Points:** 2

**Acceptance Criteria:**
1. Filter panel in sidebar
2. Checkboxes for each type:
   - Actors
   - Systems
   - Containers
   - Components
   - Stores
3. Unchecked types hidden
4. Connection visibility follows
5. Filter persists in session

---

### US-103: Filter by Tag
**As a** diagram viewer
**I want to** filter by tags
**So that** I can see categorized objects

**Priority:** P1 (High)
**Story Points:** 3

**Acceptance Criteria:**
1. Tag filter in sidebar
2. Select tags to include/exclude
3. Filter modes:
   - Show tagged (hide others)
   - Highlight tagged (dim others)
4. Multiple tags: AND/OR toggle
5. Filter persists in session
6. Clear all button

---

### US-104: Navigate by Keyboard
**As a** power user
**I want to** navigate with keyboard
**So that** I can work without mouse

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. Tab cycles through objects
2. Enter drills down
3. Backspace drills up
4. Arrow keys navigate (when object selected)
5. Escape deselects
6. Focus indicators visible
7. Screen reader compatible

---

## EPIC 10: SETTINGS & PREFERENCES

### US-110: Theme Preference
**As a** user
**I want to** choose my theme
**So that** I have a comfortable experience

**Priority:** P1 (High)
**Story Points:** 2

**Acceptance Criteria:**
1. Theme options:
   - Light
   - Dark
   - System (auto)
2. Applies immediately
3. Persists across sessions
4. Affects:
   - UI chrome
   - Canvas background
   - Node colors

---

### US-111: Notification Preferences
**As a** user
**I want to** manage notifications
**So that** I control alerts

**Priority:** P1 (High)
**Story Points:** 2

**Acceptance Criteria:**
1. Notification settings:
   - In-app: On/Off per type
   - Email: Off/Instant/Daily digest
2. Types:
   - Comments & mentions
   - Workspace invites
   - Version updates
   - Weekly summary
3. Do not disturb schedule (future)

---

### US-112: Keyboard Shortcuts
**As a** power user
**I want to** customize shortcuts
**So that** I can work efficiently

**Priority:** P2 (Medium)
**Story Points:** 3

**Acceptance Criteria:**
1. Shortcuts reference: Ctrl+/
2. Shows all shortcuts
3. Search shortcuts
4. Custom bindings:
   - Click to change
   - Record new keys
   - Conflict detection
5. Reset to defaults
6. Export/import bindings

---

### US-113: Workspace Defaults
**As a** workspace admin
**I want to** set workspace defaults
**So that** projects start consistently

**Priority:** P2 (Medium)
**Story Points:** 2

**Acceptance Criteria:**
1. Default settings for:
   - New project template
   - Default tag groups
   - Default technologies
   - Theme
2. Applies to new projects
3. Existing projects unchanged

---

## EPIC 11: ADVANCED INTELLIGENCE (IcePanel++)

### US-120: Automated Threat Modeling
**As a** security architect
**I want to** auto-generate a threat model from my diagram
**So that** I can identify security risks early

**Priority:** P2 (Enhanced)
**Story Points:** 8

**Acceptance Criteria:**
1. "Generate Threat Model" button in security panel
2. Analysis based on STRIDE methodology:
   - Spoofing, Tampering, Repudiation, Info Disclosure, Denial of Service, Elevation of Privilege
3. Detection logic:
   - Public Internet -> Database (Direct connection)
   - Missing Authentication on API
   - Unencrypted data flow
4. Output:
   - List of potential threats
   - Severity scoring (High/Medium/Low)
   - Suggested mitigations
5. Ability to mark threats as "Mitigated" or "Accepted Risk"

### US-121: Cloud Cost Estimation
**As a** solution architect
**I want to** estimate the monthly cost of my architecture
**So that** I can optimize for budget

**Priority:** P2 (Enhanced)
**Story Points:** 5

**Acceptance Criteria:**
1. Map generic nodes to cloud provider services (e.g., "Postgres" -> "AWS RDS db.t3.medium")
2. Input expected traffic/storage volume
3. "Calculate Cost" action fetches live pricing from AWS/Azure/GCP APIs
4. Breakdown by component and total monthly estimate
5. "Budget Alert" threshold: Warn if design exceeds $X/month

### US-122: Infrastructure-as-Code Export
**As a** DevOps engineer
**I want to** export my diagram to Terraform
**So that** I can scaffold the infrastructure

**Priority:** P2 (Enhanced)
**Story Points:** 8

**Acceptance Criteria:**
1. "Export to IaC" option
2. Select target language: Terraform, Pulumi, AWS CDK
3. Select provider: AWS, Azure, GCP
4. Output includes:
   - Resource definitions for each container
   - Security groups/firewall rules for connections
   - IAM roles based on relationships
5. Download as .zip or push to Git repo

---

## EPIC 12: ENTERPRISE GOVERNANCE

### US-130: Data Lineage Tracking
**As a** data governance officer
**I want to** trace sensitive data flows
**So that** I can ensure GDPR compliance

**Priority:** P3 (Future)
**Story Points:** 5

**Acceptance Criteria:**
1. Define data fields on connection flows (e.g., `user.email`, `credit_card`)
2. "Highlight Path" mode for specific data types
3. Auto-flag components touching PII (Personally Identifiable Information)
4. Generate "Data Processing Record" report for auditors

### US-131: Software Supply Chain Visibility
**As a** security compliance officer
**I want to** see 3rd party dependencies on the diagram
**So that** I can assess vendor risk

**Priority:** P3 (Future)
**Story Points:** 5

**Acceptance Criteria:**
1. Import SBOM (Software Bill of Materials) for a component
2. Visualize nested dependencies as a sub-diagram
3. Highlight libraries with known CVEs (vulnerabilities)
4. Overlay license types (MIT, GPL, Proprietary)
5. Search for "Log4j" to find all affected components

### US-132: Sustainability Score (GreenOps)
**As a** CTO
**I want to** assess the carbon footprint of our architecture
**So that** we can meet sustainability goals

**Priority:** P3 (Future)
**Story Points:** 3

**Acceptance Criteria:**
1. Calculate estimated CO2 emissions based on:
   - Cloud region carbon intensity
   - Resource sizing
   - Utilization patterns (always-on vs serverless)
2. Sustainability Scorecard (A-F grade)
3. Suggestions: "Move to Region X to reduce carbon by 20%"

---

## EPIC 13: GAMIFICATION & LEARNING

### US-140: Onboarding Quests
**As a** new hire
**I want to** complete interactive onboarding quests
**So that** I learn the system architecture quickly

**Priority:** P3 (Future)
**Story Points:** 5

**Acceptance Criteria:**
1. "Start Onboarding" mode overlay
2. Guided tour steps:
   - "Find the Checkout Service" (Click to verify)
   - "Trace the path of a login request" (Select connections)
   - "Identify the single point of failure"
3. Progress tracker and completion badge
4. Managers can create custom quests

### US-141: Architecture Certification
**As a** tech lead
**I want to** certify developers on specific domains
**So that** I know they understand the system

**Priority:** P3 (Future)
**Story Points:** 5

**Acceptance Criteria:**
1. Auto-generate quizzes from the model metadata
2. Questions like:
   - "What database does the Payment Service use?"
   - "Which service calls the Fraud Detection API?"
3. Timed quiz mode
4. "Certified Architect" badge on user profile upon passing

---

## EPIC 14: OPERATIONAL INTEGRATION

### US-150: Live Status Widgets
**As a** developer on call
**I want to** see live service health on the diagram
**So that** I can diagnose incidents contextually

**Priority:** P3 (Future)
**Story Points:** 8

**Acceptance Criteria:**
1. Integration settings for Datadog, Prometheus, or New Relic
2. Map diagram objects to monitoring service IDs
3. Live badge on node showing:
   - Uptime / Error Rate / Latency
   - Color coded (Green/Yellow/Red)
4. Click badge to deep-link to monitoring dashboard

### US-151: Incident Overlay
**As a** incident commander
**I want to** visualize the blast radius of an outage
**So that** I can coordinate the response

**Priority:** P3 (Future)
**Story Points:** 5

**Acceptance Criteria:**
1. "Incident Mode" toggle
2. Select "Down" component(s)
3. Visual propagation:
   - Highlight dependent services (Direct impact)
   - Highlight upstream services (Cascading failure)
4. Show owner contact info for all affected nodes

---

## EPIC 15: DEVELOPER ECOSYSTEM

### US-160: VS Code Extension
**As a** developer
**I want to** view and edit diagrams in VS Code
**So that** I don't have to switch context

**Priority:** P3 (Future)
**Story Points:** 8

**Acceptance Criteria:**
1. Render `.pen` files directly in editor
2. Two-way sync with web platform
3. "Go to Code" link from diagram node to source file
4. "Show in Diagram" context menu in code explorer

### US-161: Architecture CLI
**As a** DevOps engineer
**I want to** check architecture rules in CI/CD
**So that** I prevent architectural drift

**Priority:** P3 (Future)
**Story Points:** 5

**Acceptance Criteria:**
1. CLI tool `arch-cli`
2. Commands:
   - `arch-cli check`: Validate rules (e.g., "No circular dependencies")
   - `arch-cli diff`: Show changes vs main branch
   - `arch-cli export`: Generate static assets
3. Exit code 1 on violation (blocks build)
4. JSON output for reporting
