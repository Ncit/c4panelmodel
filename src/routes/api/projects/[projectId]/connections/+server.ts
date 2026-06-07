import { json } from '@sveltejs/kit';
import { requireUser, requireProjectAccess } from '$lib/server/guards';
import { createConnection } from '$lib/server/services/model';
import { ensureEdgeForConnection } from '$lib/server/services/diagram';
import { CreateConnectionSchema } from '$lib/server/schemas';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request, locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'EDITOR');
		const body = CreateConnectionSchema.parse(await request.json());

		const connection = await createConnection({
			projectId: params.projectId,
			sourceId: body.sourceId,
			targetId: body.targetId,
			label: body.label ?? null,
			technology: body.technology ?? null
		});

		if (body.diagramId) {
			await ensureEdgeForConnection(body.diagramId, connection.id);
		}

		return json({ connection });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/projects/${params.projectId}/connections` });
	}
};
