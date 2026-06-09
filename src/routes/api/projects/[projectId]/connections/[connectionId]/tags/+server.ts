import { json } from '@sveltejs/kit';
import { requireUser, requireProjectAccess } from '$lib/server/guards';
import { db } from '$lib/server/db';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

// GET: list tags for a connection.
export const GET: RequestHandler = async ({ locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'VIEWER');

		const tags = await db.connectionTag.findMany({
			where: { connectionId: params.connectionId },
			include: { tag: { include: { group: { select: { name: true } } } } }
		});

		return json({
			tags: tags.map((ct) => ({
				id: ct.tag.id,
				name: ct.tag.name,
				color: ct.tag.color,
				groupName: ct.tag.group.name
			}))
		});
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/projects/${params.projectId}/connections/${params.connectionId}/tags` });
	}
};

// POST: assign or unassign a tag to a connection.
export const POST: RequestHandler = async ({ request, locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'EDITOR');

		const body = await request.json();
		const { action, tagId } = body as { action: 'assign' | 'unassign'; tagId: string };

		if (!tagId || !action) {
			return json({ error: 'action and tagId are required' }, { status: 400 });
		}

		// Verify connection belongs to project.
		const conn = await db.connection.findFirst({
			where: { id: params.connectionId, projectId: params.projectId },
			select: { id: true }
		});
		if (!conn) return json({ error: 'Connection not found' }, { status: 404 });

		if (action === 'assign') {
			await db.connectionTag.upsert({
				where: { connectionId_tagId: { connectionId: params.connectionId, tagId } },
				update: {},
				create: { connectionId: params.connectionId, tagId }
			});
		} else if (action === 'unassign') {
			await db.connectionTag.deleteMany({
				where: { connectionId: params.connectionId, tagId }
			});
		}

		return json({ ok: true });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/projects/${params.projectId}/connections/${params.connectionId}/tags` });
	}
};
