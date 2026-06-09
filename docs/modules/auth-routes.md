# Authentication & Account Management

> **Scope**: `src/routes/(auth)/`

Handles user login, registration, email verification, and password reset flows with server-side Supabase integration.

## Architecture

- Route-based structure with paired `+page.server.ts` (server logic) and `+page.svelte` (UI) files
- Shared `+layout.svelte` provides centered card layout with branding
- Server actions access `locals.supabase` for auth operations: `signInWithPassword`, `signUp`, `verifyOtp`, `resetPasswordForEmail`, `updateUser`
- Cross-cutting concerns via shared utilities: `$lib/server/rateLimit`, `$lib/utils/validation`

## Routes

| Route | Description |
|-------|-------------|
| `/login` | Email/password login |
| `/register` | New user registration |
| `/verify-email/[token]` | Email verification via OTP |
| `/reset-password` | Request password reset |
| `/reset-password/[token]` | Set new password |

## Security

- Load functions guard against authenticated users by redirecting to `/dashboard`
- Token-based routes validate OTP tokens before processing
- IP/email-based rate limiting on auth endpoints
