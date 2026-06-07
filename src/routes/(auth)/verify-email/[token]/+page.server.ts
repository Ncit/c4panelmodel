import { db } from '$lib/server/db';
import type { PageServerLoad } from './$types';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
	const record = await db.emailVerification.findUnique({
		where: { token: params.token }
	});

	if (!record || record.verifiedAt || record.expiresAt < new Date()) {
		return { success: false, message: 'This verification link is invalid or has expired.' };
	}

	// Mark email as verified.
	await db.user.update({
		where: { id: record.userId },
		data: { emailVerified: new Date() }
	});

	// Mark token as used.
	await db.emailVerification.update({
		where: { id: record.id },
		data: { verifiedAt: new Date() }
	});

	redirect(302, '/login?verified=true');
};
