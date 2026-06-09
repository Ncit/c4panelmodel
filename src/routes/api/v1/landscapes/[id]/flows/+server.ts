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

// GET /api/v1/landscapes/[id]/flows
export const GET: RequestHandler = async ({ request, params, url }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });

		const limit = Math.min(Number(url.searchParams.get('limit') ?? 50), 200);
		const offset = Number(url.searchParams.get('offset') ?? 0);

		const flows = await db.flow.findMany({
			where: { projectId: params.id },
			select: {
				id: true, name: true, description: true, createdAt: true, updatedAt: true,
				_count: { select: { steps: true } }
			},
			orderBy: { updatedAt: 'desc' },
			take: limit,
			skip: offset
		});

		return json({ data: flows, total: flows.length, limit, offset });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/v1/landscapes/${params.id}/flows` });
	}
};

// POST /api/v1/landscapes/[id]/flows
export const POST: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });
		if (!auth.scopes.includes('write')) return json({ error: 'Insufficient scope' }, { status: 403 });

		const body = await request.json();
		const flow = await db.flow.create({
			data: {
				projectId: params.id,
				name: body.name,
				description: body.description ?? null,
				diagramId: body.diagramId
			}
		});

		return json({ data: flow }, { status: 201 });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/v1/landscapes/${params.id}/flows` });
	}
};
