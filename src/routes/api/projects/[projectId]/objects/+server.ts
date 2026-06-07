import { json } from '@sveltejs/kit';
import { requireUser, requireProjectAccess } from '$lib/server/guards';
import { createObject } from '$lib/server/services/model';
import { addNodeToDiagram } from '$lib/server/services/diagram';
import { db } from '$lib/server/db';
import { CreateObjectSchema } from '$lib/server/schemas';
import { ApiError, handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

// POST: create a new model object, optionally placing it on a diagram.
export const POST: RequestHandler = async ({ request, locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'EDITOR');

		const body = CreateObjectSchema.parse(await request.json());
		const object = await createObject({
			projectId: params.projectId,
			type: body.type,
			name: body.name,
			parentId: body.parentId ?? null,
			isExternal: body.isExternal ?? false
		});

		if (body.diagramId && typeof body.x === 'number' && typeof body.y === 'number') {
			await addNodeToDiagram(body.diagramId, object.id, body.x, body.y);
		}

		await db.activity.create({
			data: {
				projectId: params.projectId,
				userId: user.id,
				type: 'CREATED',
				entityType: 'object',
				entityId: object.id,
				metadata: { name: object.name, type: object.type }
			}
		});

		return json({ object });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/projects/${params.projectId}/objects` });
	}
};
