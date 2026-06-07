import { json } from '@sveltejs/kit';
import { requireUser, requireProjectAccess } from '$lib/server/guards';
import { updateObject, deleteObject } from '$lib/server/services/model';
import { db } from '$lib/server/db';
import { UpdateObjectSchema } from '$lib/server/schemas';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

export const PATCH: RequestHandler = async ({ request, locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'EDITOR');
		const body = UpdateObjectSchema.parse(await request.json());
		const object = await updateObject(params.objectId, body);
		return json({ object });
	} catch (err) {
		return handleApiError(err, { method: 'PATCH', path: `/api/projects/${params.projectId}/objects/${params.objectId}` });
	}
};

export const DELETE: RequestHandler = async ({ locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'EDITOR');
		await deleteObject(params.objectId);
		await db.activity.create({
			data: {
				projectId: params.projectId,
				userId: user.id,
				type: 'DELETED',
				entityType: 'object',
				entityId: params.objectId
			}
		});
		return json({ ok: true });
	} catch (err) {
		return handleApiError(err, { method: 'DELETE', path: `/api/projects/${params.projectId}/objects/${params.objectId}` });
	}
};
