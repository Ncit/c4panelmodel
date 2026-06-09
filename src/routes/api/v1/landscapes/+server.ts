import { json } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { validateApiKey } from '$lib/server/services/technology';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

async function authApi(request: Request): Promise<{ workspaceId: string; scopes: string[] } | null> {
	const authHeader = request.headers.get('authorization') ?? '';
	if (authHeader.startsWith('Bearer ')) {
		const key = authHeader.slice(7);
		return validateApiKey(key);
	}
	return null;
}

// GET /api/v1/landscapes — list projects accessible via API key.
export const GET: RequestHandler = async ({ request, url }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });

		const limit = Math.min(Number(url.searchParams.get('limit') ?? 20), 100);
		const offset = Number(url.searchParams.get('offset') ?? 0);

		const projects = await db.project.findMany({
			where: { workspace: { id: auth.workspaceId } },
			select: {
				id: true,
				name: true,
				description: true,
				createdAt: true,
				updatedAt: true,
				_count: { select: { objects: true, connections: true, diagrams: true } }
			},
			orderBy: { updatedAt: 'desc' },
			take: limit,
			skip: offset
		});

		const total = await db.project.count({ where: { workspace: { id: auth.workspaceId } } });

		return json({ data: projects, total, limit, offset });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: '/api/v1/landscapes' });
	}
};
