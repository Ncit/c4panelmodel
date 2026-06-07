import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { requireProjectAccess } from '$lib/server/guards';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const project = await db.project.findUnique({
		where: { id: params.projectId },
		include: { _count: { select: { objects: true, diagrams: true, connections: true, flows: true } } }
	});
	if (!project) throw redirect(303, '/dashboard');
	return {
		settings: {
			name: project.name,
			description: project.description ?? '',
			archived: project.archivedAt !== null,
			counts: project._count
		}
	};
};

export const actions: Actions = {
	update: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'ADMIN');
		const form = await request.formData();
		const name = ((form.get('name') as string) ?? '').trim();
		const description = ((form.get('description') as string) ?? '').trim();
		if (!name) return fail(400, { error: 'Project name is required.' });
		await db.project.update({ where: { id: params.projectId }, data: { name, description: description || null } });
		return { ok: true, message: 'Settings saved.' };
	},
	archive: async ({ locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'ADMIN');
		const p = await db.project.findUnique({ where: { id: params.projectId }, select: { archivedAt: true } });
		await db.project.update({
			where: { id: params.projectId },
			data: { archivedAt: p?.archivedAt ? null : new Date() }
		});
		return { ok: true, message: p?.archivedAt ? 'Project restored.' : 'Project archived.' };
	},
	delete: async ({ request, locals, params }) => {
		const { project } = await requireProjectAccess(locals.user!.id, params.projectId, 'OWNER');
		const form = await request.formData();
		const confirm = (form.get('confirm') as string) ?? '';
		if (confirm !== project.name) return fail(400, { error: 'Type the project name exactly to confirm deletion.' });
		await db.project.delete({ where: { id: params.projectId } });
		throw redirect(303, '/dashboard/projects');
	}
};
