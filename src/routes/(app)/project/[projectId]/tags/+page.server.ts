import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { requireProjectAccess } from '$lib/server/guards';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const groups = await db.tagGroup.findMany({
		where: { projectId: params.projectId },
		include: { tags: { include: { _count: { select: { objects: true } } }, orderBy: { order: 'asc' } } },
		orderBy: { order: 'asc' }
	});
	return {
		groups: groups.map((g) => ({
			id: g.id,
			name: g.name,
			exclusive: g.exclusive,
			allowMultiple: g.allowMultiple,
			tags: g.tags.map((t) => ({ id: t.id, name: t.name, color: t.color, usage: t._count.objects }))
		}))
	};
};

const PALETTE = ['#2563eb', '#16a34a', '#d97706', '#dc2626', '#7c3aed', '#0891b2', '#db2777', '#65a30d'];

export const actions: Actions = {
	createGroup: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		const name = ((form.get('name') as string) ?? '').trim();
		if (!name) return fail(400, { error: 'Name required.' });
		const exists = await db.tagGroup.findFirst({ where: { projectId: params.projectId, name } });
		if (exists) return fail(400, { error: 'Group already exists.' });
		await db.tagGroup.create({ data: { projectId: params.projectId, name } });
		return { ok: true };
	},
	createTag: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		const groupId = form.get('groupId') as string;
		const name = ((form.get('name') as string) ?? '').trim();
		if (!name) return fail(400, { error: 'Name required.' });
		const count = await db.tag.count({ where: { groupId } });
		await db.tag.create({ data: { groupId, name, color: PALETTE[count % PALETTE.length] } });
		return { ok: true };
	},
	deleteTag: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		await db.tag.delete({ where: { id: form.get('tagId') as string } });
		return { ok: true };
	},
	deleteGroup: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		await db.tagGroup.delete({ where: { id: form.get('groupId') as string } });
		return { ok: true };
	}
};
