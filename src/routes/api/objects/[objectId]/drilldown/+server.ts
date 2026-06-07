import { json } from '@sveltejs/kit';
import { requireUser, requireProjectAccess } from '$lib/server/guards';
import { getOrCreateChildDiagram } from '$lib/server/services/diagram';
import { db } from '$lib/server/db';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

// POST: find or create the child diagram for an object, return its id.
export const POST: RequestHandler = async ({ locals, params }) => {
	try {
		const user = requireUser(locals);
		const object = await db.modelObject.findUnique({
			where: { id: params.objectId },
			select: { projectId: true }
		});
		if (!object) return json({ error: 'Object not found' }, { status: 404 });
		await requireProjectAccess(user.id, object.projectId, 'EDITOR');

		const child = await getOrCreateChildDiagram(params.objectId);
		if (!child) return json({ drillable: false });
		return json({ drillable: true, diagramId: child.id });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/objects/${params.objectId}/drilldown` });
	}
};
