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

// GET /api/v1/landscapes/[id]/model/connections
export const GET: RequestHandler = async ({ request, params, url }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });

		const connections = await db.connection.findMany({
			where: { projectId: params.id },
			select: { id: true, sourceId: true, targetId: true, label: true, technology: true, direction: true, lineStyle: true, createdAt: true },
			orderBy: { createdAt: 'asc' }
		});

		return json({ data: connections, total: connections.length });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/v1/landscapes/${params.id}/model/connections` });
	}
};

// POST /api/v1/landscapes/[id]/model/connections
export const POST: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });
		if (!auth.scopes.includes('write')) return json({ error: 'Insufficient scope' }, { status: 403 });

		const body = await request.json();
		const connection = await db.connection.create({
			data: {
				projectId: params.id,
				sourceId: body.sourceId,
				targetId: body.targetId,
				label: body.label ?? null,
				technology: body.technology ?? null,
				direction: body.direction ?? 'OUTGOING',
				lineStyle: body.lineStyle ?? 'SOLID'
			}
		});

		return json({ data: connection }, { status: 201 });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/v1/landscapes/${params.id}/model/connections` });
	}
};
