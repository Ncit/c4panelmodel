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

// GET /api/v1/landscapes/[id]/diagrams
export const GET: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });

		const diagrams = await db.diagram.findMany({
			where: { projectId: params.id },
			select: { id: true, name: true, level: true, parentObjectId: true, createdAt: true, updatedAt: true, _count: { select: { nodes: true, edges: true } } },
			orderBy: { name: 'asc' }
		});

		return json({ data: diagrams, total: diagrams.length });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/v1/landscapes/${params.id}/diagrams` });
	}
};
