import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { randomBytes } from 'node:crypto';
import { sendPasswordResetEmail } from '$lib/server/email';
import { consumeToken } from '$lib/server/rateLimit';
import { env } from '$lib/server/env';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, getClientAddress }) => {
		const form = await request.formData();
		const email = ((form.get('email') as string | null) ?? '').trim().toLowerCase();

		if (!email) {
			return fail(400, { email, error: 'Email is required.' });
		}

		// Rate limit password reset requests.
		const clientIp = getClientAddress();
		const rl = await consumeToken('login', `reset:${email}:${clientIp}`);
		if (!rl.allowed) {
			return fail(429, { email, error: 'Too many requests. Try again later.' });
		}

		const user = await db.user.findUnique({ where: { email } });

		// Always show success to avoid user enumeration.
		if (!user) {
			return { success: true };
		}

		// Generate a secure random token.
		const token = randomBytes(32).toString('hex');

		// Invalidate any existing unused tokens for this user.
		await db.passwordResetToken.updateMany({
			where: { userId: user.id, usedAt: null },
			data: { usedAt: new Date() }
		});

		// Create new token (valid for 1 hour).
		await db.passwordResetToken.create({
			data: {
				token,
				userId: user.id,
				expiresAt: new Date(Date.now() + 60 * 60 * 1000)
			}
		});

		const origin = env.ORIGIN ?? 'http://localhost:5173';
		await sendPasswordResetEmail(user.email, token, origin);

		return { success: true };
	}
};
