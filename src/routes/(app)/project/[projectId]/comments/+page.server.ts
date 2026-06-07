import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { requireProjectAccess } from '$lib/server/guards';
import type { Actions, PageServerLoad } from './$types';

const TYPES = ['COMMENT', 'QUESTION', 'ISSUE', 'IDEA'] as const;

export const load: PageServerLoad = async ({ params }) => {
	const comments = await db.comment.findMany({
		where: { projectId: params.projectId, parentId: null },
		include: {
			author: { select: { name: true, email: true, avatarUrl: true } },
			object: { select: { name: true } }
		},
		orderBy: { createdAt: 'desc' }
	});
	return {
		types: TYPES,
		comments: comments.map((c) => ({
			id: c.id,
			type: c.type,
			content: c.content,
			resolved: c.resolved,
			createdAt: c.createdAt.toISOString(),
			object: c.object?.name ?? null,
			author: { name: c.author.name, email: c.author.email, avatarUrl: c.author.avatarUrl }
		}))
	};
};

export const actions: Actions = {
	create: async ({ request, locals, params }) => {
		const user = locals.user!;
		await requireProjectAccess(user.id, params.projectId, 'VIEWER');
		const form = await request.formData();
		const content = ((form.get('content') as string) ?? '').trim();
		const type = (form.get('type') as string) ?? 'COMMENT';
		if (!content) return fail(400, { error: 'Write something first.' });
		const validType = (TYPES as readonly string[]).includes(type) ? type : 'COMMENT';
		const comment = await db.comment.create({
			data: { projectId: params.projectId, authorId: user.id, content, type: validType as never }
		});
		await db.activity.create({
			data: {
				projectId: params.projectId,
				userId: user.id,
				type: 'COMMENTED',
				entityType: 'comment',
				entityId: comment.id,
				metadata: { type: validType }
			}
		});
		return { ok: true };
	},
	toggleResolved: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		const id = form.get('id') as string;
		const c = await db.comment.findFirst({ where: { id, projectId: params.projectId } });
		if (c) await db.comment.update({ where: { id }, data: { resolved: !c.resolved } });
		return { ok: true };
	},
	delete: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		await db.comment.deleteMany({ where: { id: form.get('id') as string, projectId: params.projectId } });
		return { ok: true };
	}
};
