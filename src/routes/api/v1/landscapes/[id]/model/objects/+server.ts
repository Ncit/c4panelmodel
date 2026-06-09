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

// GET /api/v1/landscapes/[id]/model/objects
export const GET: RequestHandler = async ({ request, params, url }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });

		const project = await db.project.findFirst({
			where: { id: params.id, workspaceId: auth.workspaceId },
			select: { id: true }
		});
		if (!project) return json({ error: 'Project not found' }, { status: 404 });

		const limit = Math.min(Number(url.searchParams.get('limit') ?? 100), 500);
		const offset = Number(url.searchParams.get('offset') ?? 0);

		const objects = await db.modelObject.findMany({
			where: { projectId: params.id },
			select: { id: true, name: true, type: true, status: true, displayDescription: true, isExternal: true, parentId: true, createdAt: true, updatedAt: true },
			orderBy: { name: 'asc' },
			take: limit,
			skip: offset
		});

		return json({ data: objects, total: objects.length, limit, offset });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/v1/landscapes/${params.id}/model/objects` });
	}
};

// POST /api/v1/landscapes/[id]/model/objects
export const POST: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });
		if (!auth.scopes.includes('write')) return json({ error: 'Insufficient scope' }, { status: 403 });

		const body = await request.json();
		const object = await db.modelObject.create({
			data: {
				projectId: params.id,
				type: body.type,
				name: body.name,
				displayDescription: body.description ?? null,
				status: body.status ?? 'LIVE',
				isExternal: body.isExternal ?? false,
				parentId: body.parentId ?? null
			}
		});

		return json({ data: object }, { status: 201 });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/v1/landscapes/${params.id}/model/objects` });
	}
};
