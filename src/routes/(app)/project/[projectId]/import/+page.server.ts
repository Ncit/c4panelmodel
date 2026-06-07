import { fail, redirect } from '@sveltejs/kit';
import { importProjectJSON } from '$lib/server/services/export';
import { requireProjectAccess, requireWorkspaceRole } from '$lib/server/guards';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, locals, params }) => {
		const user = locals.user!;
		const { project } = await requireProjectAccess(user.id, params.projectId);
		await requireWorkspaceRole(user.id, project.workspaceId, 'EDITOR');

		const form = await request.formData();
		const file = form.get('file') as File | null;
		const name = ((form.get('name') as string) ?? '').trim();
		if (!file) return fail(400, { error: 'Choose a JSON file.' });

		let data;
		try {
			data = JSON.parse(await file.text());
		} catch {
			return fail(400, { error: 'Invalid JSON.' });
		}
		if (data.format !== 'c4panel') return fail(400, { error: 'Not a C4Panel export (expected format "c4panel").' });

		const result = await importProjectJSON(project.workspaceId, user.id, data, name || undefined);
		redirect(303, `/project/${result.project.id}/diagram/${result.firstDiagramId}`);
	}
};
