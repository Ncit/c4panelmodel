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

// GET /api/v1/landscapes/[id]/model/connections/[connId]
export const GET: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });

		const connection = await db.connection.findFirst({
			where: { id: params.connId, projectId: params.id },
			include: {
				source: { select: { id: true, name: true, type: true } },
				target: { select: { id: true, name: true, type: true } },
				tags: { select: { tag: { select: { id: true, name: true, color: true } } } }
			}
		});
		if (!connection) return json({ error: 'Connection not found' }, { status: 404 });

		return json({ data: connection });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/v1/landscapes/${params.id}/model/connections/${params.connId}` });
	}
};

// PATCH /api/v1/landscapes/[id]/model/connections/[connId]
export const PATCH: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });
		if (!auth.scopes.includes('write')) return json({ error: 'Insufficient scope' }, { status: 403 });

		const body = await request.json();
		const connection = await db.connection.update({
			where: { id: params.connId },
			data: {
				...(body.label !== undefined && { label: body.label }),
				...(body.technology !== undefined && { technology: body.technology }),
				...(body.direction !== undefined && { direction: body.direction }),
				...(body.lineStyle !== undefined && { lineStyle: body.lineStyle })
			}
		});

		return json({ data: connection });
	} catch (err) {
		return handleApiError(err, { method: 'PATCH', path: `/api/v1/landscapes/${params.id}/model/connections/${params.connId}` });
	}
};

// DELETE /api/v1/landscapes/[id]/model/connections/[connId]
export const DELETE: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });
		if (!auth.scopes.includes('write')) return json({ error: 'Insufficient scope' }, { status: 403 });

		await db.connection.delete({ where: { id: params.connId } });
		return json({ data: { deleted: true } });
	} catch (err) {
		return handleApiError(err, { method: 'DELETE', path: `/api/v1/landscapes/${params.id}/model/connections/${params.connId}` });
	}
};
