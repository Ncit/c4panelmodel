import type { Handle, HandleServerError } from '@sveltejs/kit';
import { randomUUID } from 'node:crypto';
import { createSupabaseServerClient } from '$lib/supabase';
import { db } from '$lib/server/db';
import {
	generateCsrfToken,
	setCsrfCookie,
	validateCsrf,
	csrfCookieName,
	applySecurityHeaders
} from '$lib/server/security';
import { consumeToken } from '$lib/server/rateLimit';
import { logger } from '$lib/server/logger';

// ---- Main request hook ----

export const handle: Handle = async ({ event, resolve }) => {
	const start = Date.now();
	const requestId = randomUUID();
	event.locals.requestId = requestId;

	// --- 1. Supabase Auth session validation ---
	const supabase = createSupabaseServerClient(event.cookies);
	event.locals.supabase = supabase;

	const {
		data: { user: supabaseUser }
	} = await supabase.auth.getUser();

	if (supabaseUser) {
		// Fetch the full profile from our public.users table
		const dbUser = await db.user.findUnique({
			where: { id: supabaseUser.id },
			select: { id: true, email: true, name: true, avatarUrl: true, emailVerified: true, theme: true }
		});

		event.locals.user = {
			id: supabaseUser.id,
			email: supabaseUser.email ?? dbUser?.email ?? '',
			name: dbUser?.name ?? null,
			avatarUrl: dbUser?.avatarUrl ?? null,
			emailVerified: dbUser?.emailVerified ?? null,
			theme: dbUser?.theme ?? 'system'
		};
	} else {
		event.locals.user = null;
	}

	// --- 2. CSRF cookie ---
	// Ensure every visitor gets a CSRF cookie so the client can echo it.
	if (!event.cookies.get(csrfCookieName)) {
		setCsrfCookie(event.cookies, generateCsrfToken());
	}

	// --- 3. CSRF validation for API routes (non-GET) ---
	// SvelteKit form actions have built-in origin checking so we skip those.
	const isApiRoute = event.url.pathname.startsWith('/api/');
	const isStateChanging = !['GET', 'HEAD', 'OPTIONS'].includes(event.request.method);

	if (isApiRoute && isStateChanging) {
		if (!validateCsrf(event.cookies, event.request.headers)) {
			logger.warn('CSRF validation failed', {
				requestId,
				method: event.request.method,
				path: event.url.pathname
			});
			return new Response(JSON.stringify({ error: 'Invalid CSRF token' }), {
				status: 403,
				headers: { 'content-type': 'application/json' }
			});
		}
	}

	// --- 4. Rate limiting on sensitive endpoints ---
	if (isStateChanging || event.url.pathname === '/api/search') {
		let bucket: string | null = null;
		let key: string | null = null;

		if (event.url.pathname === '/login' && event.request.method === 'POST') {
			bucket = 'login';
			key = event.request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
		} else if (event.url.pathname === '/register' && event.request.method === 'POST') {
			bucket = 'register';
			key = event.request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
		} else if (event.url.pathname === '/api/search') {
			bucket = 'search';
			key = event.locals.user?.id ?? event.request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
		} else if (isApiRoute) {
			bucket = 'api';
			key = event.locals.user?.id ?? event.request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
		}

		if (bucket && key) {
			const result = await consumeToken(bucket, key);
			if (!result.allowed) {
				logger.warn('Rate limit exceeded', {
					requestId,
					bucket,
					key,
					retryAfterMs: result.retryAfterMs
				});
				return new Response(
					JSON.stringify({ error: 'Too many requests. Please try again later.' }),
					{
						status: 429,
						headers: {
							'content-type': 'application/json',
							'retry-after': String(Math.ceil((result.retryAfterMs ?? 60000) / 1000))
						}
					}
				);
			}
		}
	}

	// --- 5. Resolve and apply security headers ---
	const response = await resolve(event);
	applySecurityHeaders(response);

	// --- 6. Request logging ---
	const duration = Date.now() - start;
	logger.info('request', {
		requestId,
		method: event.request.method,
		path: event.url.pathname,
		status: response.status,
		durationMs: duration,
		userId: event.locals.user?.id
	});

	return response;
};

// ---- Global error handler ----

export const handleError: HandleServerError = async ({ error, event, status, message }) => {
	const requestId = event.locals.requestId ?? 'unknown';

	logger.error('Unhandled server error', {
		requestId,
		status,
		message,
		method: event.request.method,
		path: event.url.pathname,
		stack: error instanceof Error ? error.stack : undefined
	});

	// In production, never leak error details to the client.
	if (process.env.NODE_ENV === 'production') {
		return {
			message: 'An unexpected error occurred.',
			requestId
		};
	}

	return {
		message,
		requestId
	};
};
