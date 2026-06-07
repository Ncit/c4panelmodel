import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { requireProjectAccess } from '$lib/server/guards';
import { exportProjectJSON, importProjectJSON } from '$lib/server/services/export';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const versions = await db.version.findMany({
		where: { projectId: params.projectId },
		include: { createdBy: { select: { name: true, email: true } } },
		orderBy: { createdAt: 'desc' }
	});
	return {
		versions: versions.map((v) => ({
			id: v.id,
			name: v.name,
			description: v.description,
			createdAt: v.createdAt.toISOString(),
			author: v.createdBy.name ?? v.createdBy.email
		}))
	};
};

export const actions: Actions = {
	snapshot: async ({ request, locals, params }) => {
		const user = locals.user!;
		await requireProjectAccess(user.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		const name = ((form.get('name') as string) ?? '').trim();
		const description = ((form.get('description') as string) ?? '').trim() || null;
		if (!name) return fail(400, { error: 'Give this version a name.' });
		const snapshot = await exportProjectJSON(params.projectId);
		await db.version.create({
			data: { projectId: params.projectId, name, description, snapshot: snapshot as never, createdById: user.id }
		});
		await db.activity.create({
			data: { projectId: params.projectId, userId: user.id, type: 'VERSIONED', entityType: 'version', entityId: params.projectId, metadata: { name } }
		});
		return { ok: true };
	},
	restore: async ({ request, locals, params }) => {
		const user = locals.user!;
		const { project } = await requireProjectAccess(user.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		const versionId = form.get('versionId') as string;
		const version = await db.version.findFirst({ where: { id: versionId, projectId: params.projectId } });
		if (!version) return fail(404, { error: 'Version not found.' });
		// Restore non-destructively: import the snapshot as a new project.
		const result = await importProjectJSON(project.workspaceId, user.id, version.snapshot as never, `${version.name} (restored)`);
		return { ok: true, restoredProjectId: result.project.id };
	},
	delete: async ({ request, locals, params }) => {
		await requireProjectAccess(locals.user!.id, params.projectId, 'EDITOR');
		const form = await request.formData();
		await db.version.deleteMany({ where: { id: form.get('versionId') as string, projectId: params.projectId } });
		return { ok: true };
	}
};
