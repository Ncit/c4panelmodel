import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import {
	hashPassword,
	generateSessionToken,
	createSession,
	setSessionCookie
} from '$lib/server/auth';
import { isValidEmail, passwordIssues } from '$lib/utils/validation';
import { sendVerificationEmail } from '$lib/server/email';
import { consumeToken } from '$lib/server/rateLimit';
import { env } from '$lib/server/env';
import { randomBytes } from 'node:crypto';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) redirect(302, '/dashboard');
};

export const actions: Actions = {
	default: async ({ request, cookies, getClientAddress }) => {
		const form = await request.formData();
		const name = (form.get('name') as string | null)?.trim() ?? '';
		const email = ((form.get('email') as string | null) ?? '').trim().toLowerCase();
		const password = (form.get('password') as string | null) ?? '';

		// Rate limit registrations.
		const clientIp = getClientAddress();
		const rl = await consumeToken('register', clientIp);
		if (!rl.allowed) {
			return fail(429, { email, name, error: 'Too many registrations. Try again later.' });
		}

		if (!isValidEmail(email)) {
			return fail(400, { email, name, error: 'Enter a valid email address.' });
		}
		const issues = passwordIssues(password);
		if (issues.length) {
			return fail(400, { email, name, error: `Password needs ${issues.join(', ')}.` });
		}

		const existing = await db.user.findUnique({ where: { email } });
		if (existing) {
			return fail(400, { email, name, error: 'An account with that email already exists.' });
		}

		const user = await db.user.create({
			data: { email, name: name || null, passwordHash: hashPassword(password) }
		});

		// Create email verification token.
		const verifyToken = randomBytes(32).toString('hex');
		await db.emailVerification.create({
			data: {
				token: verifyToken,
				userId: user.id,
				expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours
			}
		});

		const origin = env.ORIGIN ?? 'http://localhost:5173';
		await sendVerificationEmail(user.email, verifyToken, origin);

		const token = generateSessionToken();
		const session = await createSession(token, user.id, request.headers.get('user-agent') ?? undefined);
		setSessionCookie(cookies, token, session.expiresAt);

		redirect(302, '/welcome');
	}
};
