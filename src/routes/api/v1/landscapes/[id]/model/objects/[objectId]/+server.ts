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

// GET /api/v1/landscapes/[id]/model/objects/[objectId]
export const GET: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });

		const object = await db.modelObject.findFirst({
			where: { id: params.objectId, projectId: params.id },
			include: {
				tags: { select: { tag: { select: { id: true, name: true, color: true } } } },
				technologies: { select: { technology: { select: { id: true, name: true, iconUrl: true } } } }
			}
		});
		if (!object) return json({ error: 'Object not found' }, { status: 404 });

		return json({ data: object });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/v1/landscapes/${params.id}/model/objects/${params.objectId}` });
	}
};

// PATCH /api/v1/landscapes/[id]/model/objects/[objectId]
export const PATCH: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });
		if (!auth.scopes.includes('write')) return json({ error: 'Insufficient scope' }, { status: 403 });

		const body = await request.json();
		const object = await db.modelObject.update({
			where: { id: params.objectId },
			data: {
				...(body.name !== undefined && { name: body.name }),
				...(body.type !== undefined && { type: body.type }),
				...(body.description !== undefined && { displayDescription: body.description }),
				...(body.status !== undefined && { status: body.status }),
				...(body.isExternal !== undefined && { isExternal: body.isExternal }),
				...(body.parentId !== undefined && { parentId: body.parentId })
			}
		});

		return json({ data: object });
	} catch (err) {
		return handleApiError(err, { method: 'PATCH', path: `/api/v1/landscapes/${params.id}/model/objects/${params.objectId}` });
	}
};

// DELETE /api/v1/landscapes/[id]/model/objects/[objectId]
export const DELETE: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });
		if (!auth.scopes.includes('write')) return json({ error: 'Insufficient scope' }, { status: 403 });

		await db.modelObject.delete({ where: { id: params.objectId } });
		return json({ data: { deleted: true } });
	} catch (err) {
		return handleApiError(err, { method: 'DELETE', path: `/api/v1/landscapes/${params.id}/model/objects/${params.objectId}` });
	}
};
