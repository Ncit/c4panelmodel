import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import type { Actions } from './$types';

export const actions: Actions = {
	update: async ({ request, locals }) => {
		const form = await request.formData();
		const name = ((form.get('name') as string) ?? '').trim();
		if (name.length < 1) return fail(400, { error: 'Name required.' });
		await db.user.update({ where: { id: locals.user!.id }, data: { name } });
		return { ok: true };
	},
	avatar: async ({ request, locals }) => {
		const form = await request.formData();
		const avatarUrl = ((form.get('avatarUrl') as string) ?? '').trim();
		// Empty string means remove; non-empty means set to new URL
		await db.user.update({
			where: { id: locals.user!.id },
			data: { avatarUrl: avatarUrl || null }
		});
		return { ok: true };
	}
};
