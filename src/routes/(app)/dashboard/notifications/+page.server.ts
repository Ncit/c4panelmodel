import { db } from '$lib/server/db';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const notifications = await db.notification.findMany({
		where: { userId: locals.user!.id },
		orderBy: { createdAt: 'desc' },
		take: 100
	});
	return { notifications };
};

export const actions: Actions = {
	markAllRead: async ({ locals }) => {
		await db.notification.updateMany({ where: { userId: locals.user!.id, read: false }, data: { read: true } });
		return { ok: true };
	}
};
