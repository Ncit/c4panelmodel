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

// GET /api/v1/landscapes/[id]/decisions
export const GET: RequestHandler = async ({ request, params, url }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });

		const limit = Math.min(Number(url.searchParams.get('limit') ?? 50), 200);
		const offset = Number(url.searchParams.get('offset') ?? 0);
		const status = url.searchParams.get('status');

		const decisions = await db.decisionRecord.findMany({
			where: {
				projectId: params.id,
				...(status ? { status } : {})
			},
			select: {
				id: true, title: true, status: true, context: true, decision: true,
				consequences: true, createdAt: true, updatedAt: true
			},
			orderBy: { updatedAt: 'desc' },
			take: limit,
			skip: offset
		});

		return json({ data: decisions, total: decisions.length, limit, offset });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/v1/landscapes/${params.id}/decisions` });
	}
};

// POST /api/v1/landscapes/[id]/decisions
export const POST: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });
		if (!auth.scopes.includes('write')) return json({ error: 'Insufficient scope' }, { status: 403 });

		const body = await request.json();
		const decision = await db.decisionRecord.create({
			data: {
				projectId: params.id,
				title: body.title,
				status: body.status ?? 'PROPOSED',
				context: body.context ?? null,
				decision: body.decision ?? null,
				consequences: body.consequences ?? null
			}
		});

		return json({ data: decision }, { status: 201 });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/v1/landscapes/${params.id}/decisions` });
	}
};
