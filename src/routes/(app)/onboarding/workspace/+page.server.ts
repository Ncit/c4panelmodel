import { fail, redirect } from '@sveltejs/kit';
import { createWorkspace } from '$lib/server/services/workspace';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, locals, cookies }) => {
		const user = locals.user!;
		const form = await request.formData();
		const name = ((form.get('name') as string) ?? '').trim();
		const description = ((form.get('description') as string) ?? '').trim();

		if (name.length < 2) return fail(400, { error: 'Workspace name is too short.', name });

		const ws = await createWorkspace(user.id, name, description);
		cookies.set('c4panel_ws', ws.id, { path: '/', httpOnly: false, sameSite: 'lax', maxAge: 60 * 60 * 24 * 365 });
		redirect(303, '/dashboard/projects?new=1');
	}
};
