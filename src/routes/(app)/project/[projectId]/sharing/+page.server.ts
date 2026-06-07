import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { requireProjectAccess } from '$lib/server/guards';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const links = await db.shareLink.findMany({
		where: { projectId: params.projectId },
		orderBy: { createdAt: 'desc' }
	});
	const diagrams = await db.diagram.findMany({
		where: { projectId: params.projectId },
		select: { id: true, name: true },
		orderBy: { createdAt: 'asc' }
	});
	return {
		diagrams,
		links: links.map((l) => ({
			id: l.id,
			token: l.token,
			diagramId: l.diagramId,
			expiresAt: l.expiresAt?.toISOString() ?? null,
			accessCount: l.accessCount,
			createdAt: l.createdAt.toISOString()
		}))
	};
};

export const actions: Actions = {
	create: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		const diagramId = (form.get('diagramId') as string) || null;
		const days = parseInt((form.get('expiresDays') as string) ?? '0', 10);
		const expiresAt = days > 0 ? new Date(Date.now() + days * 86400_000) : null;
		await db.shareLink.create({ data: { projectId: params.projectId, diagramId, expiresAt } });
		return { ok: true };
	},
	revoke: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		await db.shareLink.deleteMany({ where: { id: form.get('id') as string, projectId: params.projectId } });
		return { ok: true };
	}
};
