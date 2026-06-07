import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { requireWorkspaceRole } from '$lib/server/guards';
import type { Actions } from './$types';

export const actions: Actions = {
	update: async ({ request, locals, params }) => {
		const user = locals.user!;
		await requireWorkspaceRole(user.id, params.workspaceId, 'ADMIN');
		const form = await request.formData();
		const name = ((form.get('name') as string) ?? '').trim();
		const description = ((form.get('description') as string) ?? '').trim();
		if (name.length < 2) return fail(400, { error: 'Name too short.' });
		await db.workspace.update({ where: { id: params.workspaceId }, data: { name, description: description || null } });
		return { ok: true };
	}
};
