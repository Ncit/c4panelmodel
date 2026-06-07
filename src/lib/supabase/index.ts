/**
 * Supabase client utilities for SvelteKit SSR.
 *
 * Creates properly configured Supabase clients that handle
 * cookie-based session management for server-side rendering.
 */

import { createServerClient, createBrowserClient, type CookieOptions } from '@supabase/ssr';
import { PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_PUBLISHABLE_KEY } from '$env/static/public';
import type { Cookies } from '@sveltejs/kit';

/**
 * Create a Supabase client for server-side usage (load functions, form actions, API routes).
 * Must be called per-request with the event's cookies object.
 */
export function createSupabaseServerClient(cookies: Cookies) {
	return createServerClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
		cookies: {
			getAll() {
				return cookies.getAll();
			},
			setAll(cookiesToSet) {
				cookiesToSet.forEach(({ name, value, options }) => {
					cookies.set(name, value, { ...options, path: '/' });
				});
			}
		}
	});
}

/**
 * Create a Supabase client for browser-side usage (Svelte components, stores).
 * Uses a singleton pattern internally — safe to call multiple times.
 */
export function createSupabaseBrowserClient() {
	return createBrowserClient(PUBLIC_SUPABASE_URL, PUBLIC_SUPABASE_PUBLISHABLE_KEY);
}

// Re-export types for convenience
export type { CookieOptions };
