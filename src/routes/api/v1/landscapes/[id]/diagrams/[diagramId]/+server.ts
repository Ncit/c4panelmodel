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

// GET /api/v1/landscapes/[id]/diagrams/[diagramId]
export const GET: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });

		const diagram = await db.diagram.findFirst({
			where: { id: params.diagramId, projectId: params.id },
			include: {
				nodes: {
					select: {
						id: true, objectId: true, x: true, y: true, width: true, height: true,
						object: { select: { name: true, type: true } }
					}
				},
				edges: {
					select: {
						id: true, connectionId: true, isImplied: true,
						connection: { select: { label: true, technology: true, direction: true } }
					}
				}
			}
		});
		if (!diagram) return json({ error: 'Diagram not found' }, { status: 404 });

		return json({ data: diagram });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/v1/landscapes/${params.id}/diagrams/${params.diagramId}` });
	}
};

// PATCH /api/v1/landscapes/[id]/diagrams/[diagramId]
export const PATCH: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });
		if (!auth.scopes.includes('write')) return json({ error: 'Insufficient scope' }, { status: 403 });

		const body = await request.json();
		const diagram = await db.diagram.update({
			where: { id: params.diagramId },
			data: {
				...(body.name !== undefined && { name: body.name }),
				...(body.description !== undefined && { description: body.description }),
				...(body.scopeObjectId !== undefined && { scopeObjectId: body.scopeObjectId })
			}
		});

		return json({ data: diagram });
	} catch (err) {
		return handleApiError(err, { method: 'PATCH', path: `/api/v1/landscapes/${params.id}/diagrams/${params.diagramId}` });
	}
};

// DELETE /api/v1/landscapes/[id]/diagrams/[diagramId]
export const DELETE: RequestHandler = async ({ request, params }) => {
	try {
		const auth = await authApi(request);
		if (!auth) return json({ error: 'Unauthorized' }, { status: 401 });
		if (!auth.scopes.includes('write')) return json({ error: 'Insufficient scope' }, { status: 403 });

		await db.diagram.delete({ where: { id: params.diagramId } });
		return json({ data: { deleted: true } });
	} catch (err) {
		return handleApiError(err, { method: 'DELETE', path: `/api/v1/landscapes/${params.id}/diagrams/${params.diagramId}` });
	}
};
