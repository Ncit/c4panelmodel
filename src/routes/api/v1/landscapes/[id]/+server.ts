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

// GET /api/v1/landscapes/[id]
export const GET: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });

		const project = await db.project.findFirst({
			where: { id: params.id, workspaceId: auth.workspaceId },
			include: {
				_count: { select: { objects: true, connections: true, diagrams: true, flows: true } }
			}
		});
		if (!project) return json({ error: 'Project not found' }, { status: 404 });

		return json({ data: project });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/v1/landscapes/${params.id}` });
	}
};
