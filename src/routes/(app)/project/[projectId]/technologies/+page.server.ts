import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { requireProjectAccess } from '$lib/server/guards';
import type { Actions, PageServerLoad } from './$types';

const CATEGORIES = ['Language', 'Framework', 'Database', 'Messaging', 'Infrastructure', 'Protocol', 'Other'];

export const load: PageServerLoad = async ({ params }) => {
	const techs = await db.technology.findMany({
		where: { projectId: params.projectId },
		include: { _count: { select: { objects: true } } },
		orderBy: [{ category: 'asc' }, { name: 'asc' }]
	});
	return {
		categories: CATEGORIES,
		technologies: techs.map((t) => ({
			id: t.id,
			name: t.name,
			category: t.category,
			description: t.description,
			usage: t._count.objects
		}))
	};
};

export const actions: Actions = {
	create: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		const name = ((form.get('name') as string) ?? '').trim();
		const category = ((form.get('category') as string) ?? 'Other').trim() || 'Other';
		if (!name) return fail(400, { error: 'Name required.' });
		const exists = await db.technology.findFirst({ where: { projectId: params.projectId, name } });
		if (exists) return fail(400, { error: 'Technology already exists.' });
		await db.technology.create({
			data: { projectId: params.projectId, name, category, isCustom: true }
		});
		return { ok: true };
	},
	delete: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		const id = form.get('id') as string;
		// Only allow deleting technologies owned by this project.
		await db.technology.deleteMany({ where: { id, projectId: params.projectId } });
		return { ok: true };
	}
};
