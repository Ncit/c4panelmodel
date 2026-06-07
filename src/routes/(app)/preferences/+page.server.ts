import { db } from '$lib/server/db';
import type { Actions } from './$types';

export const actions: Actions = {
	theme: async ({ request, locals }) => {
		const form = await request.formData();
		const theme = (form.get('theme') as string) || 'system';
		await db.user.update({ where: { id: locals.user!.id }, data: { theme } });
		return { ok: true };
	}
};
