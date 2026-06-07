import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import {
	verifyPassword,
	generateSessionToken,
	createSession,
	setSessionCookie
} from '$lib/server/auth';
import { consumeToken, resetBucket } from '$lib/server/rateLimit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (locals.user) redirect(302, '/dashboard');
};

export const actions: Actions = {
	default: async ({ request, cookies, getClientAddress }) => {
		const form = await request.formData();
		const email = ((form.get('email') as string | null) ?? '').trim().toLowerCase();
		const password = (form.get('password') as string | null) ?? '';
		const remember = form.get('remember') === 'on';

		// Persistent rate limiting (survives server restarts).
		const clientIp = getClientAddress();
		const rlKey = `${email}:${clientIp}`;
		const rl = await consumeToken('login', rlKey);
		if (!rl.allowed) {
			const mins = Math.ceil((rl.retryAfterMs ?? 900000) / 60000);
			return fail(429, { email, error: `Too many attempts. Try again in ${mins} min.` });
		}

		const user = await db.user.findUnique({ where: { email } });
		if (!user || !verifyPassword(password, user.passwordHash)) {
			return fail(400, { email, error: 'Invalid email or password.' });
		}

		// Successful login — reset the rate-limit bucket.
		await resetBucket('login', rlKey);

		const token = generateSessionToken();
		const session = await createSession(token, user.id, request.headers.get('user-agent') ?? undefined);
		setSessionCookie(cookies, token, session.expiresAt);
		void remember;

		redirect(302, '/dashboard');
	}
};
