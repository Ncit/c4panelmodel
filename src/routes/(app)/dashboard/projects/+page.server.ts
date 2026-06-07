import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { listProjects, createProject } from '$lib/server/services/project';
import { requireWorkspaceRole } from '$lib/server/guards';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { currentWorkspaceId } = await parent();
	const projects = currentWorkspaceId ? await listProjects(currentWorkspaceId, true) : [];
	return { projects, currentWorkspaceId };
};

export const actions: Actions = {
	create: async ({ request, locals, cookies }) => {
		const user = locals.user!;
		const form = await request.formData();
		const name = ((form.get('name') as string) ?? '').trim();
		const description = ((form.get('description') as string) ?? '').trim();
		const template = (form.get('template') as string) === 'sample' ? 'sample' : 'blank';

		let workspaceId = cookies.get('c4panel_ws');
		if (!workspaceId) {
			// Fall back to the user's first workspace if no cookie is set yet.
			const first = await db.workspaceMember.findFirst({
				where: { userId: user.id },
				orderBy: { joinedAt: 'asc' }
			});
			workspaceId = first?.workspaceId;
		}

		if (!workspaceId) return fail(400, { error: 'No workspace selected.' });
		if (name.length < 2) return fail(400, { error: 'Project name is too short.' });

		await requireWorkspaceRole(user.id, workspaceId, 'EDITOR');

		const { project, diagram } = await createProject({
			workspaceId,
			userId: user.id,
			name,
			description,
			template
		});

		redirect(303, `/project/${project.id}/diagram/${diagram.id}`);
	},

	archive: async ({ request, locals }) => {
		const user = locals.user!;
		const form = await request.formData();
		const id = form.get('id') as string;
		const { project } = await import('$lib/server/guards').then((m) =>
			m.requireProjectAccess(user.id, id, 'ADMIN')
		);
		const { db } = await import('$lib/server/db');
		await db.project.update({
			where: { id: project.id },
			data: { archivedAt: project.archivedAt ? null : new Date() }
		});
		return { ok: true };
	}
};
