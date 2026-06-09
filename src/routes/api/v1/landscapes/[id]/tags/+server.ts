import { json } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { validateApiKey } from '$lib/server/services/technology';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

function authApi(request: Request) {
	const authHeader = request.headers.get('authorization') ?? '';
	if (authHeader.startsWith('Bearer ')) return validateApiKey(authHeader.slice(7));
	return Promise.resolve(null);
}

// GET /api/v1/landscapes/[id]/tags
export const GET: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });

		const tagGroups = await db.tagGroup.findMany({
			where: { projectId: params.id },
			include: {
				tags: { select: { id: true, name: true, color: true } }
			},
			orderBy: { name: 'asc' }
		});

		return json({ data: tagGroups, total: tagGroups.length });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/v1/landscapes/${params.id}/tags` });
	}
};

// POST /api/v1/landscapes/[id]/tags
export const POST: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });
		if (!auth.scopes.includes('write')) return json({ error: 'Insufficient scope' }, { status: 403 });

		const body = await request.json();

		// Create or find tag group, then create tag within it.
		const group = await db.tagGroup.upsert({
			where: { projectId_name: { projectId: params.id, name: body.groupName ?? 'Default' } },
			update: {},
			create: { projectId: params.id, name: body.groupName ?? 'Default' }
		});

		const tag = await db.tag.create({
			data: {
				groupId: group.id,
				name: body.name,
				color: body.color ?? '#64748b'
			}
		});

		return json({ data: tag }, { status: 201 });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/v1/landscapes/${params.id}/tags` });
	}
};
