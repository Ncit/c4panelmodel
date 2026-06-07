import { json } from '@sveltejs/kit';
import { requireUser, requireProjectAccess } from '$lib/server/guards';
import { db } from '$lib/server/db';
import { UpdateConnectionSchema } from '$lib/server/schemas';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

export const PATCH: RequestHandler = async ({ request, locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'EDITOR');
		const body = UpdateConnectionSchema.parse(await request.json());
		const connection = await db.connection.update({
			where: { id: params.connectionId },
			data: {
				label: body.label,
				description: body.description,
				technology: body.technology,
				direction: body.direction,
				lineStyle: body.lineStyle
			}
		});
		return json({ connection });
	} catch (err) {
		return handleApiError(err, { method: 'PATCH', path: `/api/projects/${params.projectId}/connections/${params.connectionId}` });
	}
};

export const DELETE: RequestHandler = async ({ locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'EDITOR');
		await db.connection.delete({ where: { id: params.connectionId } });
		return json({ ok: true });
	} catch (err) {
		return handleApiError(err, { method: 'DELETE', path: `/api/projects/${params.projectId}/connections/${params.connectionId}` });
	}
};
