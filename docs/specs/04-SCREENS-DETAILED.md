# Detailed Screens & Pages Specification

## 1. PUBLIC PAGES (Unauthenticated)

### 1.1 Landing Page
**Route:** `/`
**Purpose:** Marketing and conversion page

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Logo]                    [Features] [Pricing] [Login] [Get Started]│
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│                     Hero Section                                    │
│     "Visualize your software architecture"                          │
│     [Subheadline with value prop]                                   │
│     [Get Started Free]  [Watch Demo]                                │
│                                                                     │
│     [Hero Image: Interactive diagram preview]                       │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                     Trusted By Section                              │
│     [Logo] [Logo] [Logo] [Logo] [Logo] [Logo]                      │
├─────────────────────────────────────────────────────────────────────┤
│                     Features Section                                │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐                  │
│  │ C4 Model    │ │ Real-time   │ │ Version     │                  │
│  │ Diagrams    │ │ Collaboration│ │ Control     │                  │
│  └─────────────┘ └─────────────┘ └─────────────┘                  │
├─────────────────────────────────────────────────────────────────────┤
│                     How It Works                                    │
│  1. Create → 2. Connect → 3. Document → 4. Share                   │
├─────────────────────────────────────────────────────────────────────┤
│                     Pricing Section                                 │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐                  │
│  │    Free     │ │    Pro      │ │  Enterprise │                  │
│  │   $0/mo     │ │  $12/mo     │ │   Custom    │                  │
│  └─────────────┘ └─────────────┘ └─────────────┘                  │
├─────────────────────────────────────────────────────────────────────┤
│                     Testimonials                                    │
│     [Quote cards from customers]                                    │
├─────────────────────────────────────────────────────────────────────┤
│                     CTA Section                                     │
│     "Ready to visualize your architecture?"                         │
│     [Start Free Trial]                                              │
├─────────────────────────────────────────────────────────────────────┤
│ Footer: Links, Social, Legal                                        │
└─────────────────────────────────────────────────────────────────────┘
```

**Components Used:**
- `<LandingNav>` - Marketing navigation
- `<Hero>` - Hero section with CTA
- `<LogoCloud>` - Trusted by logos
- `<FeatureGrid>` - Feature cards
- `<HowItWorks>` - Step-by-step
- `<PricingTable>` - Pricing comparison
- `<TestimonialCarousel>` - Customer quotes
- `<CTASection>` - Final call to action
- `<Footer>` - Site footer

---

### 1.2 Login Page
**Route:** `/login`
**Purpose:** User authentication

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│                          [Logo]                                      │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                     Welcome back                              │   │
│  │                                                               │   │
│  │  Email                                                        │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │ email@example.com                                        │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  Password                                       [Forgot?]     │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │ ••••••••••••                                             │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  ☐ Remember me                                                │   │
│  │                                                               │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │                    Sign In                               │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  ────────────── or continue with ──────────────              │   │
│  │                                                               │   │
│  │  [Google]  [GitHub]  [Microsoft]                             │   │
│  │                                                               │   │
│  │  Don't have an account? [Sign up]                            │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

**Components Used:**
- `<AuthLayout>` - Centered card layout
- `<Logo>` - App logo
- `<TextInput>` - Email, password fields
- `<Checkbox>` - Remember me
- `<Button>` - Sign in button
- `<Divider>` - Or separator
- `<OAuthButton>` - Social login buttons
- `<Link>` - Forgot password, sign up links

**States:**
- Default: Empty form
- Loading: Submit button shows spinner
- Error: Field errors + general error toast
- Success: Redirect to dashboard

---

### 1.3 Registration Page
**Route:** `/register`
**Purpose:** New user signup

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│                          [Logo]                                      │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                   Create your account                         │   │
│  │                                                               │   │
│  │  Full Name                                                    │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │ John Doe                                                 │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  Email                                                        │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │ john@example.com                                         │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  Password                                                     │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │ ••••••••••••                                             │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │  [████████░░] Strong                                         │   │
│  │                                                               │   │
│  │  ☑ I agree to the Terms of Service and Privacy Policy        │   │
│  │                                                               │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │                   Create Account                         │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  ────────────── or continue with ──────────────              │   │
│  │                                                               │   │
│  │  [Google]  [GitHub]  [Microsoft]                             │   │
│  │                                                               │   │
│  │  Already have an account? [Sign in]                          │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

**Additional Components:**
- `<PasswordStrengthIndicator>` - Visual strength meter
- Password requirements hint

---

### 1.4 Forgot Password Page
**Route:** `/reset-password`
**Purpose:** Request password reset

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│                          [Logo]                                      │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                   Reset your password                         │   │
│  │                                                               │   │
│  │  Enter your email address and we'll send you a link          │   │
│  │  to reset your password.                                      │   │
│  │                                                               │   │
│  │  Email                                                        │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │ email@example.com                                        │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │                   Send Reset Link                        │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  [← Back to login]                                           │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

**Success State:**
```
┌─────────────────────────────────────────────────────────────────────┐
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                      ✓ Check your email                       │   │
│  │                                                               │   │
│  │  We've sent a password reset link to                          │   │
│  │  john@example.com                                             │   │
│  │                                                               │   │
│  │  Didn't receive it? [Resend email]                           │   │
│  │                                                               │   │
│  │  [← Back to login]                                           │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 1.5 Set New Password Page
**Route:** `/reset-password/:token`
**Purpose:** Set new password from reset link

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│                          [Logo]                                      │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                   Set new password                            │   │
│  │                                                               │   │
│  │  New Password                                                 │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │ ••••••••••••                                             │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │  [████████░░] Strong                                         │   │
│  │                                                               │   │
│  │  Confirm Password                                             │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │ ••••••••••••                                             │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │                   Reset Password                         │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 1.6 Shared View Page
**Route:** `/share/:linkId`
**Purpose:** View shared diagram (no auth required)

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Logo]    "E-Commerce Platform" shared by John    [Create Account] │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │                                                                │ │
│  │                                                                │ │
│  │                    [Diagram Canvas]                            │ │
│  │                    (Read-only)                                 │ │
│  │                                                                │ │
│  │                                                                │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  [Zoom Controls]                              [Minimap]            │
├─────────────────────────────────────────────────────────────────────┤
│ Shared with [App Name] • Create your own diagrams free             │
└─────────────────────────────────────────────────────────────────────┘
```

**Features:**
- Read-only diagram view
- Pan and zoom enabled
- Flow playback (if shared with flow)
- No editing capabilities
- CTA to create account

---

## 2. ONBOARDING PAGES

### 2.1 Welcome Page
**Route:** `/welcome`
**Purpose:** Post-registration welcome

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│                          [Logo]                                      │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                                                               │   │
│  │                   Welcome to [App Name], John! 🎉             │   │
│  │                                                               │   │
│  │     You're all set to start documenting your architecture.    │   │
│  │                                                               │   │
│  │  ┌───────────────────────────────────────────────────────┐   │   │
│  │  │  🏢  Create a Workspace                                │   │   │
│  │  │      Set up a space for your team                      │   │   │
│  │  └───────────────────────────────────────────────────────┘   │   │
│  │                                                               │   │
│  │  ┌───────────────────────────────────────────────────────┐   │   │
│  │  │  📋  Start from Template                               │   │   │
│  │  │      Begin with a pre-built architecture               │   │   │
│  │  └───────────────────────────────────────────────────────┘   │   │
│  │                                                               │   │
│  │  ┌───────────────────────────────────────────────────────┐   │   │
│  │  │  🎓  Take the Tutorial                                 │   │   │
│  │  │      Learn the basics in 5 minutes                     │   │   │
│  │  └───────────────────────────────────────────────────────┘   │   │
│  │                                                               │   │
│  │                          [Skip for now]                       │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 2.2 Create Workspace Page
**Route:** `/onboarding/workspace`
**Purpose:** Set up first workspace

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│           Step 1 of 3 ─────●──────○──────○                          │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                   Create your workspace                       │   │
│  │                                                               │   │
│  │  A workspace is where you and your team collaborate on        │   │
│  │  architecture diagrams.                                       │   │
│  │                                                               │   │
│  │  Workspace Name                                               │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │ Acme Corp                                                │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  URL                                                          │   │
│  │  app.example.com/┌──────────────────────────────────────────┐│   │
│  │                  │ acme-corp                                 ││   │
│  │                  └──────────────────────────────────────────┘│   │
│  │                                                               │   │
│  │  Description (optional)                                       │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │ Architecture diagrams for Acme Corp                      │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  [Back]                                         [Continue →] │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 2.3 Invite Team Page
**Route:** `/onboarding/invite`
**Purpose:** Invite initial team members

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│           Step 2 of 3 ─────●─────●──────○                           │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                   Invite your team                            │   │
│  │                                                               │   │
│  │  Collaboration is better together! Invite teammates           │   │
│  │  to your workspace.                                           │   │
│  │                                                               │   │
│  │  Email addresses (one per line)                               │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │ alice@acme.com                                           │ │   │
│  │  │ bob@acme.com                                             │ │   │
│  │  │                                                          │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  Role for invitees                                           │   │
│  │  ┌─────────────────────────────────────────────────────────┐ │   │
│  │  │ Editor                                              [▾] │ │   │
│  │  └─────────────────────────────────────────────────────────┘ │   │
│  │                                                               │   │
│  │  [Skip this step]                               [Continue →] │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 2.4 Choose Template Page
**Route:** `/onboarding/template`
**Purpose:** Start with a template

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│           Step 3 of 3 ─────●─────●─────●                            │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                   Choose a starting point                     │   │
│  │                                                               │   │
│  │  [All] [Microservices] [Monolith] [Event-driven] [Serverless]│   │
│  │                                                               │   │
│  │  ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐    │   │
│  │  │ [Preview] │ │ [Preview] │ │ [Preview] │ │ [Preview] │    │   │
│  │  │           │ │           │ │           │ │           │    │   │
│  │  │ Micro-    │ │ E-Commerce│ │ Event Bus │ │ Serverless│    │   │
│  │  │ services  │ │ Platform  │ │ Pattern   │ │ API       │    │   │
│  │  │           │ │           │ │           │ │           │    │   │
│  │  │ [Use]     │ │ [Use]     │ │ [Use]     │ │ [Use]     │    │   │
│  │  └───────────┘ └───────────┘ └───────────┘ └───────────┘    │   │
│  │                                                               │   │
│  │  ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐    │   │
│  │  │ [Preview] │ │ [Preview] │ │ [Preview] │ │  + Blank  │    │   │
│  │  │ SaaS      │ │ Mobile    │ │ Data      │ │  Start    │    │   │
│  │  │ Platform  │ │ Backend   │ │ Pipeline  │ │  Fresh    │    │   │
│  │  │ [Use]     │ │ [Use]     │ │ [Use]     │ │  [Use]    │    │   │
│  │  └───────────┘ └───────────┘ └───────────┘ └───────────┘    │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 3. DASHBOARD PAGES

### 3.1 Home Dashboard
**Route:** `/dashboard`
**Purpose:** Main landing after login

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Logo] [Acme Corp ▾]                    🔍   🔔(3)  [John Doe ▾]   │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Good morning, John 👋                                              │
│                                                                     │
│  Quick Actions                                                      │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐                  │
│  │ + New       │ │ 📋 Browse   │ │ 📊 Recent   │                  │
│  │   Project   │ │   Templates │ │   Activity  │                  │
│  └─────────────┘ └─────────────┘ └─────────────┘                  │
│                                                                     │
│  Recent Projects                                          [View all]│
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐    │   │
│  │ │ [Thumb]   │ │ [Thumb]   │ │ [Thumb]   │ │ [Thumb]   │    │   │
│  │ │ E-Commerce│ │ Payment   │ │ Auth      │ │ Analytics │    │   │
│  │ │ Platform  │ │ System    │ │ Service   │ │ Pipeline  │    │   │
│  │ │ 2h ago    │ │ Yesterday │ │ 3 days    │ │ 1 week    │    │   │
│  │ └───────────┘ └───────────┘ └───────────┘ └───────────┘    │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  Recent Activity                                                    │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 🔵 Alice commented on "API Gateway" - 1h ago                 │   │
│  │ 🟢 Bob created version "v1.2" in Payment System - 2h ago     │   │
│  │ 🟡 You updated "User Service" - 3h ago                       │   │
│  │ [View all activity]                                          │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 3.2 Projects List Page
**Route:** `/dashboard/projects`
**Purpose:** Browse all projects

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Logo] [Acme Corp ▾]                    🔍   🔔(3)  [John Doe ▾]   │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Projects                                                           │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 🔍 Search projects...     [Status ▾] [Sort ▾]  [Grid][List] │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  [+ New Project]                                                    │
│                                                                     │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │ ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐  │ │
│  │ │    [Diagram     │ │    [Diagram     │ │    [Diagram     │  │ │
│  │ │    Thumbnail]   │ │    Thumbnail]   │ │    Thumbnail]   │  │ │
│  │ │                 │ │                 │ │                 │  │ │
│  │ │ E-Commerce      │ │ Payment System  │ │ Auth Service    │  │ │
│  │ │ Platform        │ │                 │ │                 │  │ │
│  │ │                 │ │                 │ │                 │  │ │
│  │ │ 12 objects      │ │ 8 objects       │ │ 5 objects       │  │ │
│  │ │ Updated 2h ago  │ │ Updated 1d ago  │ │ Updated 3d ago  │  │ │
│  │ │                 │ │                 │ │                 │  │ │
│  │ │ [Open] [•••]    │ │ [Open] [•••]    │ │ [Open] [•••]    │  │ │
│  │ └─────────────────┘ └─────────────────┘ └─────────────────┘  │ │
│  │                                                               │ │
│  │ ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐  │ │
│  │ │    [Diagram     │ │    [Diagram     │ │    + Create     │  │ │
│  │ │    Thumbnail]   │ │    Thumbnail]   │ │    New Project  │  │ │
│  │ │ Analytics       │ │ Notification    │ │                 │  │ │
│  │ │ Pipeline        │ │ Service         │ │                 │  │ │
│  │ └─────────────────┘ └─────────────────┘ └─────────────────┘  │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  [1] [2] [3] ... [10] [Next →]                                     │
└─────────────────────────────────────────────────────────────────────┘
```

**List View Alternative:**
```
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │ Name           │ Objects │ Updated    │ Owner    │ Actions   │ │
│  │────────────────┼─────────┼────────────┼──────────┼───────────│ │
│  │ E-Commerce     │ 12      │ 2h ago     │ John     │ [•••]     │ │
│  │ Payment System │ 8       │ 1d ago     │ Alice    │ [•••]     │ │
│  │ Auth Service   │ 5       │ 3d ago     │ Bob      │ [•••]     │ │
│  └───────────────────────────────────────────────────────────────┘ │
```

---

## 4. PROJECT PAGES

### 4.1 Diagram Editor Page ⭐
**Route:** `/project/:id/diagram/:diagramId`
**Purpose:** Main diagramming interface (MOST IMPORTANT SCREEN)

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Logo] [Acme Corp ▾] [E-Commerce ▾]  │  🔍  │ 👥(3) 🔔  [JD ▾]    │
├─────────────────────────────────────────────────────────────────────┤
│ ← Project │ Context > Containers > Payment API                      │
├─────────┬───────────────────────────────────────────────┬───────────┤
│         │ [Select][Pan] │ [A][S][C][P][G][D] │ [↩][↪] │ [Share]    │
│         ├───────────────────────────────────────────────┴───────────┤
│         │                                                           │
│ Diagrams│                                                           │
│ ├ Context                                                          │
│ ├ Containers●                                                      │
│ └ Components│                                                       │
│         │     ┌─────────────┐         ┌─────────────┐              │
│ Model   │     │   Actor:    │────────▶│  System:    │              │
│ ├ Actors│     │  Customer   │         │  E-Commerce │              │
│ ├ System│     └─────────────┘         └──────┬──────┘              │
│ │ └─API │                                    │                     │
│ │ └─Web │                                    ▼                     │
│ └ Stores│     ┌─────────────┐         ┌─────────────┐              │
│         │     │  External:  │◀────────│ Container:  │              │
│ Flows   │     │  Payment GW │         │   API       │              │
│ ├ Login │     └─────────────┘         └─────────────┘              │
│ └ Checkout                                                         │
│         │                                                           │
│ Tags    │                                                           │
│ ├ Status│                                                          │
│ └ Team  │                                                           │
│         ├───────────────────────────────────────────────────────────┤
│         │ Synced ✓  │  3 selected  │  Zoom: 100%  │  [?] Help     │
├─────────┴───────────────────────────────────────────────────────────┤
│         │                                               │           │
│         │                [Minimap]                      │ PROPERTIES│
│         │                                               │           │
│         │                                               │ API       │
│         │                                               │ ─────────│
│         │                                               │ Name:    │
│         │                                               │ [API    ]│
│         │                                               │          │
│         │                                               │ Type:    │
│         │                                               │ Container│
│         │                                               │          │
│         │                                               │ Status:  │
│         │                                               │ [Live ▾] │
│         │                                               │          │
│         │                                               │ Tech:    │
│         │                                               │ [Node.js]│
│         │                                               │ [+Add]   │
│         │                                               │          │
└─────────┴───────────────────────────────────────────────┴───────────┘
```

**Sections:**
1. **Top Bar**: Logo, workspace/project nav, search, presence, notifications, user
2. **Breadcrumb**: Hierarchical navigation path
3. **Toolbar**: Selection tools, object creation, undo/redo, share
4. **Left Panel** (collapsible):
   - Diagrams tree
   - Model tree
   - Flows list
   - Tags filter
5. **Canvas**: Main SvelteFlow diagram area
6. **Right Panel** (collapsible): Properties for selected object
7. **Status Bar**: Sync status, selection info, zoom, help

**Interactions:**
- Double-click canvas: Create object
- Double-click object: Drill down
- Right-click: Context menu
- Drag from handle: Create connection
- ⌘K: Command palette
- Space+drag: Pan
- Scroll: Zoom

---

### 4.2 Flow Playback Mode
**Route:** `/project/:id/diagram/:diagramId?flow=:flowId`
**Purpose:** Playing a flow on the diagram

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Logo] [Acme Corp ▾] [E-Commerce ▾]  │  Playing: Checkout Flow    │
├─────────────────────────────────────────────────────────────────────┤
│         │                                                           │
│         │  Step 3 of 8: Customer sends order                        │
│         │                                                           │
│ Flow    │     ┌─────────────┐         ┌─────────────┐              │
│ Steps   │     │   [Glow]    │═══════▶▶│   [Glow]    │              │
│         │     │  Customer   │  order  │  E-Commerce │              │
│ ○ Intro │     └─────────────┘         └─────────────┘              │
│ ○ Browse│                                                          │
│ ● Order │     ┌─────────────┐         ┌─────────────┐              │
│ ○ Pay   │     │   [Dim]     │         │    [Dim]    │              │
│ ○ Confirm     │  Payment GW │         │     API     │              │
│ ○ Done  │     └─────────────┘         └─────────────┘              │
│         │                                                           │
│         ├───────────────────────────────────────────────────────────┤
│         │   [◀ Prev]   [▶ Play]   [Next ▶]   │ Speed: [1x ▾]       │
│         │   ═══════════════●═══════════════   │ [✕ Exit]           │
└─────────┴───────────────────────────────────────────────────────────┘
```

---

### 4.3 Project Overview Page
**Route:** `/project/:id`
**Purpose:** Project home/summary

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Logo] [Acme Corp ▾] [E-Commerce Platform ▾]    🔍  🔔  [JD ▾]     │
├───────────────────────────────────────────────────┬─────────────────┤
│                                                   │                 │
│  E-Commerce Platform                    [⚙ Settings]               │
│  Main shopping system architecture                │                 │
│                                                   │ Quick Stats     │
│  ┌─────────────────────────────────────────────┐ │                 │
│  │                                             │ │ Objects: 45     │
│  │         [Context Diagram Preview]           │ │ Connections: 62 │
│  │                                             │ │ Diagrams: 8     │
│  │              [Open Editor →]                │ │ Flows: 5        │
│  └─────────────────────────────────────────────┘ │                 │
│                                                   │ Team            │
│  Recent Diagrams                       [View all] │ 👤 John (Owner)│
│  ┌───────────┐ ┌───────────┐ ┌───────────┐      │ 👤 Alice        │
│  │ Context   │ │ Payment   │ │ Auth      │      │ 👤 Bob          │
│  │ 2h ago    │ │ 1d ago    │ │ 3d ago    │      │ [+Invite]       │
│  └───────────┘ └───────────┘ └───────────┘      │                 │
│                                                   │ Activity        │
│  Recent Flows                          [View all] │ 🔵 Alice..1h   │
│  ┌───────────┐ ┌───────────┐ ┌───────────┐      │ 🟢 Bob...2h     │
│  │ Checkout  │ │ Login     │ │ Search    │      │ [View all]      │
│  └───────────┘ └───────────┘ └───────────┘      │                 │
└───────────────────────────────────────────────────┴─────────────────┘
```

---

### 4.4 Model Browser Page
**Route:** `/project/:id/model`
**Purpose:** Browse all model objects

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Project Nav]                                                       │
├───────────────┬─────────────────────────────────────────────────────┤
│               │                                                     │
│  Filters      │  Model Objects                                      │
│               │                                                     │
│  Type         │  🔍 Search...  [Type ▾] [Status ▾] [Export]        │
│  ☑ Actors     │                                                     │
│  ☑ Systems    │  ┌─────────────────────────────────────────────┐   │
│  ☑ Containers │  │ Name       │ Type      │ Status │ Domain    │   │
│  ☑ Components │  ├────────────┼───────────┼────────┼───────────┤   │
│  ☑ Stores     │  │ Customer   │ Actor     │ Live   │ -         │   │
│               │  │ E-Commerce │ System    │ Live   │ Core      │   │
│  Status       │  │ ├─ API     │ Container │ Live   │ Core      │   │
│  ☑ Live       │  │ ├─ Web App │ Container │ Live   │ Core      │   │
│  ☐ Future     │  │ └─ Database│ Store     │ Live   │ Core      │   │
│  ☐ Deprecated │  │ Payment GW │ System    │ Live   │ Payments  │   │
│               │  └─────────────────────────────────────────────┘   │
│  Domain       │                                                     │
│  ☑ All        │  [1] [2] [3] [Next →]                              │
│  ☐ Core       │                                                     │
│  ☐ Payments   │                                                     │
└───────────────┴─────────────────────────────────────────────────────┘
```

---

### 4.5 Versions Page
**Route:** `/project/:id/versions`
**Purpose:** Version history and management

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Project Nav]                                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Version History                              [+ Create Version]    │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ [Current]                                                    │   │
│  │ ●──── Working copy (unsaved changes)                        │   │
│  │ │                                                            │   │
│  │ ●──── v2.0 - Q2 Release                           2024-06-01│   │
│  │ │     "Added payment microservices"                          │   │
│  │ │     by John Doe                        [View] [Restore]   │   │
│  │ │                                                            │   │
│  │ ●──── v1.5 - Auth Refactor                        2024-05-15│   │
│  │ │     "Migrated to OAuth 2.0"                                │   │
│  │ │     by Alice Smith                     [View] [Restore]   │   │
│  │ │                                                            │   │
│  │ ●──── v1.0 - Initial Release                      2024-04-01│   │
│  │       "First version of architecture"                        │   │
│  │       by John Doe                        [View] [Restore]   │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  Drafts                                          [+ Create Draft]   │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 📝 New microservices proposal                    2024-06-10 │   │
│  │    by Bob                          [Open] [Merge] [Discard] │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 4.6 Project Settings Page
**Route:** `/project/:id/settings`
**Purpose:** Project configuration

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Project Nav]                                                       │
├───────────────┬─────────────────────────────────────────────────────┤
│               │                                                     │
│  Settings     │  General                                            │
│  ─────────────│                                                     │
│  • General    │  Project Name                                       │
│  • Sharing    │  ┌─────────────────────────────────────────────┐   │
│  • Export     │  │ E-Commerce Platform                          │   │
│  • Danger     │  └─────────────────────────────────────────────┘   │
│               │                                                     │
│               │  Description                                        │
│               │  ┌─────────────────────────────────────────────┐   │
│               │  │ Main shopping system architecture            │   │
│               │  │                                              │   │
│               │  └─────────────────────────────────────────────┘   │
│               │                                                     │
│               │  Default Diagram                                    │
│               │  ┌─────────────────────────────────────────────┐   │
│               │  │ System Context                           [▾]│   │
│               │  └─────────────────────────────────────────────┘   │
│               │                                                     │
│               │  ─────────────────────────────────────────────────  │
│               │                                                     │
│               │  Danger Zone                                        │
│               │  ┌─────────────────────────────────────────────┐   │
│               │  │ ⚠️ Archive Project                           │   │
│               │  │ Remove from active projects list             │   │
│               │  │                              [Archive]       │   │
│               │  ├─────────────────────────────────────────────┤   │
│               │  │ 🗑️ Delete Project                            │   │
│               │  │ Permanently delete this project              │   │
│               │  │                              [Delete]        │   │
│               │  └─────────────────────────────────────────────┘   │
└───────────────┴─────────────────────────────────────────────────────┘
```

---

## 5. WORKSPACE PAGES

### 5.1 Members Page
**Route:** `/workspace/:id/members`
**Purpose:** Manage workspace members

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Workspace Nav]                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Team Members                                      [+ Invite]       │
│                                                                     │
│  🔍 Search members...                                               │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 👤 John Doe                              Owner      [•••]   │   │
│  │    john@acme.com                         Joined Jan 2024    │   │
│  ├─────────────────────────────────────────────────────────────┤   │
│  │ 👤 Alice Smith                           Admin ▾    [•••]   │   │
│  │    alice@acme.com                        Joined Feb 2024    │   │
│  ├─────────────────────────────────────────────────────────────┤   │
│  │ 👤 Bob Johnson                           Editor ▾   [•••]   │   │
│  │    bob@acme.com                          Joined Mar 2024    │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  Pending Invitations                                                │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 📧 carol@acme.com        Editor    Sent 2 days ago          │   │
│  │                                    [Resend] [Revoke]        │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

### 5.2 Billing Page
**Route:** `/workspace/:id/billing`
**Purpose:** Subscription management

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Workspace Nav]                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Billing & Subscription                                             │
│                                                                     │
│  Current Plan                                                       │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │  PRO PLAN                                    $12/user/month │   │
│  │  5 users × $12 = $60/month                                  │   │
│  │  Next billing: July 1, 2024                                 │   │
│  │                                                             │   │
│  │  [Change Plan]                              [Cancel Plan]   │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  Usage                                                              │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │  Projects: 8 / Unlimited                                    │   │
│  │  Members: 5 / Unlimited                                     │   │
│  │  Storage: 2.3 GB / 50 GB                                    │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  Payment Method                                                     │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │  💳 Visa ending in 4242                    [Update]         │   │
│  │  Expires 12/2025                                            │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  Invoices                                                           │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │  June 2024    $60.00    Paid    [Download]                  │   │
│  │  May 2024     $60.00    Paid    [Download]                  │   │
│  │  April 2024   $48.00    Paid    [Download]                  │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 6. USER PAGES

### 6.1 Profile Page
**Route:** `/profile`
**Purpose:** User profile management

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Logo]                                          🔍  🔔  [JD ▾]     │
├───────────────┬─────────────────────────────────────────────────────┤
│               │                                                     │
│  Profile      │  Profile                                            │
│  ─────────────│                                                     │
│  • Profile    │  ┌────────┐                                        │
│  • Security   │  │  [👤]  │  [Upload new photo]  [Remove]          │
│  • Preferences│  │  JD    │                                        │
│  • Notifications  └────────┘                                        │
│               │                                                     │
│               │  Full Name                                          │
│               │  ┌─────────────────────────────────────────────┐   │
│               │  │ John Doe                                     │   │
│               │  └─────────────────────────────────────────────┘   │
│               │                                                     │
│               │  Email                                              │
│               │  ┌─────────────────────────────────────────────┐   │
│               │  │ john@example.com                     [Change]│   │
│               │  └─────────────────────────────────────────────┘   │
│               │                                                     │
│               │  Job Title                                          │
│               │  ┌─────────────────────────────────────────────┐   │
│               │  │ Senior Software Architect                    │   │
│               │  └─────────────────────────────────────────────┘   │
│               │                                                     │
│               │  Timezone                                           │
│               │  ┌─────────────────────────────────────────────┐   │
│               │  │ America/New_York (UTC-5)                 [▾]│   │
│               │  └─────────────────────────────────────────────┘   │
│               │                                                     │
│               │                                    [Save Changes]   │
└───────────────┴─────────────────────────────────────────────────────┘
```

---

### 6.2 Preferences Page
**Route:** `/preferences`
**Purpose:** User preferences

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Profile Nav]                                                       │
├───────────────┬─────────────────────────────────────────────────────┤
│               │                                                     │
│  Profile      │  Preferences                                        │
│  ─────────────│                                                     │
│  • Profile    │  Appearance                                         │
│  • Security   │  ┌─────────────────────────────────────────────┐   │
│  • Preferences●  │  Theme                                        │   │
│  • Notifications │  ○ Light  ● Dark  ○ System                    │   │
│  • Shortcuts  │  └─────────────────────────────────────────────┘   │
│               │                                                     │
│               │  Editor                                             │
│               │  ┌─────────────────────────────────────────────┐   │
│               │  │  ☑ Show minimap                              │   │
│               │  │  ☑ Snap to grid                              │   │
│               │  │  ☑ Show alignment guides                     │   │
│               │  │  ☐ Auto-save (save on every change)          │   │
│               │  │                                              │   │
│               │  │  Grid size: [20px ▾]                         │   │
│               │  │  Default zoom: [100% ▾]                      │   │
│               │  └─────────────────────────────────────────────┘   │
│               │                                                     │
│               │  Accessibility                                      │
│               │  ┌─────────────────────────────────────────────┐   │
│               │  │  ☐ Reduce motion                             │   │
│               │  │  ☐ High contrast mode                        │   │
│               │  └─────────────────────────────────────────────┘   │
└───────────────┴─────────────────────────────────────────────────────┘
```

---

## 7. ERROR PAGES

### 7.1 404 Not Found
```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│                              😕                                     │
│                                                                     │
│                     Page not found                                  │
│                                                                     │
│          The page you're looking for doesn't exist                  │
│          or has been moved.                                         │
│                                                                     │
│                   [Go to Dashboard]                                 │
│                                                                     │
│                      [← Go back]                                    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### 7.2 403 Forbidden
```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│                              🔒                                     │
│                                                                     │
│                     Access denied                                   │
│                                                                     │
│          You don't have permission to access this page.             │
│                                                                     │
│                   [Request Access]                                  │
│                                                                     │
│                      [← Go back]                                    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### 7.3 500 Server Error
```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│                              😵                                     │
│                                                                     │
│                  Something went wrong                               │
│                                                                     │
│          We're working on fixing this. Please try again.            │
│                                                                     │
│                      [Try Again]                                    │
│                                                                     │
│               [Contact Support]  [← Go back]                        │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 8. INTELLIGENCE SCREENS (IcePanel++)

### 8.1 Threat Modeling Report
**Route:** `/project/:id/security/threats`
**Purpose:** View and manage security threats

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Project Nav]                                                       │
├─────────────────────────────────────────────────────────────────────┤
│  Security > Threat Model                                            │
│  [Re-Scan]  [Export Report]                                         │
│                                                                     │
│  High Priority (3)                                                  │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │ 🔴 Spoofing: Public API lacks Auth                            │ │
│  │    Component: API Gateway                                     │ │
│  │    Mitigation: Implement OAuth2 or API Keys                   │ │
│  │    [Mark Resolved]  [Ignore Risk]                             │ │
│  ├───────────────────────────────────────────────────────────────┤ │
│  │ 🔴 Info Disclosure: DB exposed to Internet                    │ │
│  │    Connection: Web App -> User DB                             │ │
│  │    Mitigation: Place DB in Private Subnet                     │ │
│  │    [Mark Resolved]  [Ignore Risk]                             │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  Medium Priority (5)                                                │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │ 🟡 Tampering: Unencrypted Traffic (HTTP)                      │ │
│  │    ...                                                        │ │
│  └───────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

### 8.2 Cloud Cost Dashboard
**Route:** `/project/:id/analytics/cost`
**Purpose:** Estimate infrastructure costs

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Project Nav]                                                       │
├─────────────────────────────────────────────────────────────────────┤
│  Analytics > Cloud Cost Estimate                                    │
│                                                                     │
│  Total Estimated Cost: $1,240 / month                               │
│  Region: us-east-1 (N. Virginia) ▾                                  │
│                                                                     │
│  Breakdown by Component                                             │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 📦 User Database (RDS Postgres db.t3.large)                 │   │
│  │    Storage: 100GB                                           │   │
│  │    Est: $140/mo                                             │   │
│  ├─────────────────────────────────────────────────────────────┤   │
│  │ 📦 API Cluster (EKS Fargate)                                │   │
│  │    vCPU: 4, RAM: 8GB                                        │   │
│  │    Est: $200/mo                                             │   │
│  ├─────────────────────────────────────────────────────────────┤   │
│  │ 🌐 Data Transfer (NAT Gateway + Outbound)                   │   │
│  │    Est: $900/mo  ⚠️ High Cost Alert                         │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                     │
│  [Export CSV]  [Optimize Suggestions]                               │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 9. GOVERNANCE SCREENS

### 9.1 Data Lineage View
**Route:** `/project/:id/model/lineage`
**Purpose:** Trace data flow

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│ [Project Nav]                                                       │
├─────────────────────────────────────────────────────────────────────┤
│  Trace Data Field: [user.email ▾]                                   │
│                                                                     │
│     ┌─────────────┐         ┌─────────────┐         ┌─────────────┐│
│     │   Web App   │────────▶│ API Gateway │────────▶│  Auth Svc   ││
│     │   (Input)   │         │  (Transit)  │         │  (Process)  ││
│     └─────────────┘         └─────────────┘         └──────┬──────┘│
│                                                            │       │
│                                                            ▼       │
│                             ┌─────────────┐         ┌─────────────┐│
│                             │ MarketingDB │◀────────│  User DB    ││
│                             │  (Store)    │         │  (Store)    ││
│                             └─────────────┘         └─────────────┘│
│                                                                     │
│  Compliance Flags:                                                  │
│  ⚠️ PII Touched: 4 Components                                       │
│  ⚠️ Cross-Region Transfer: No                                       │
└─────────────────────────────────────────────────────────────────────┘
```

### 9.2 Sustainability Scorecard
**Route:** `/project/:id/analytics/green`
**Purpose:** Carbon footprint analysis

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│  GreenOps Scorecard                                                 │
│                                                                     │
│  Overall Grade: B-                                                  │
│  Carbon Emission: ~450 kg CO2e / month                              │
│                                                                     │
│  Improvement Opportunities:                                         │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ 🍃 Switch Region                                            │   │
│  │    Move from us-east-1 to us-west-2 (Oregon)                │   │
│  │    Impact: -15% Emissions                                   │   │
│  ├─────────────────────────────────────────────────────────────┤   │
│  │ 🍃 Rightsizing                                              │   │
│  │    Dev Environment is running 24/7. Switch to on-demand?    │   │
│  │    Impact: -40% Emissions                                   │   │
│  └─────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 10. GAMIFICATION SCREENS

### 10.1 Onboarding Quest Overlay
**Route:** (Overlay on Diagram)
**Purpose:** Interactive tutorial

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│  [Diagram Canvas Background]                                        │
│                                                                     │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │  🧭 Onboarding Quest: The Payment Flow                        │ │
│  │                                                               │ │
│  │  Step 2 of 5:                                                 │ │
│  │  "Find the service that communicates with Stripe"             │ │
│  │                                                               │ │
│  │  (User must click the correct node to proceed)                │ │
│  │                                                               │ │
│  │  [Hint: Look for the 'Payment' domain]                        │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 11. OPERATIONAL SCREENS

### 11.1 Live Status Overlay
**Route:** (Toggle on Diagram)
**Purpose:** Real-time health monitoring

**Layout:**
```
┌─────────────────────────────────────────────────────────────────────┐
│  Live Status: ● Connected (Datadog)                                 │
│                                                                     │
│     ┌─────────────┐                                                 │
│     │   Web App   │                                                 │
│     │ 🟢 99.9%    │                                                 │
│     └──────┬──────┘                                                 │
│            │                                                        │
│     ┌──────▼──────┐         ┌─────────────┐                         │
│     │ API Gateway │────────▶│ Payment Svc │                         │
│     │ 🟢 99.9%    │         │ 🔴 95.2%    │ <--- Alert              │
│     └─────────────┘         │ Err: 4.8%   │                         │
│                             └─────────────┘                         │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```
