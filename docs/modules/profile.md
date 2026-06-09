# User Profile & Preferences

> **Scope**: `src/routes/(app)/profile/`, `src/routes/(app)/preferences/`

Manages user profile details, avatar uploads, theme preferences, and keyboard shortcut documentation.

## Architecture

- **Profile Route**: Personal identity data (name, avatar) with `update` and `avatar` form actions
- **Preferences Route**: UI customization (theme) and shortcuts reference

## Routes

| Route | Description |
|-------|-------------|
| `/profile` | Name, avatar management |
| `/preferences` | Theme settings |
| `/preferences/shortcuts` | Keyboard shortcuts reference |

## Avatar Upload

Client-side upload to Supabase Storage (`$lib/storage`), then server action persists the URL — separating file management from metadata persistence.
