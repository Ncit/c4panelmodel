import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { hashPassword, invalidateAllUserSessions } from '$lib/server/auth';
import { passwordIssues } from '$lib/utils/validation';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const tokenRecord = await db.passwordResetToken.findUnique({
		where: { token: params.token },
		include: { user: { select: { email: true } } }
	});

	if (!tokenRecord || tokenRecord.usedAt || tokenRecord.expiresAt < new Date()) {
		return { valid: false, email: null };
	}

	return { valid: true, email: tokenRecord.user.email };
};

export const actions: Actions = {
	default: async ({ request, params }) => {
		const form = await request.formData();
		const password = (form.get('password') as string | null) ?? '';
		const confirm = (form.get('confirm') as string | null) ?? '';

		if (password !== confirm) {
			return fail(400, { error: 'Passwords do not match.' });
		}

		const issues = passwordIssues(password);
		if (issues.length) {
			return fail(400, { error: `Password needs ${issues.join(', ')}.` });
		}

		const tokenRecord = await db.passwordResetToken.findUnique({
			where: { token: params.token }
		});

		if (!tokenRecord || tokenRecord.usedAt || tokenRecord.expiresAt < new Date()) {
			return fail(400, { error: 'This reset link has expired or already been used.' });
		}

		// Update password and invalidate all sessions.
		await db.user.update({
			where: { id: tokenRecord.userId },
			data: { passwordHash: hashPassword(password) }
		});

		await invalidateAllUserSessions(tokenRecord.userId);

		// Mark token as used.
		await db.passwordResetToken.update({
			where: { id: tokenRecord.id },
			data: { usedAt: new Date() }
		});

		redirect(302, '/login?reset=success');
	}
};
