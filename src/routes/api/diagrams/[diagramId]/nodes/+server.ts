import { json } from '@sveltejs/kit';
import { requireUser } from '$lib/server/guards';
import { addNodeToDiagram } from '$lib/server/services/diagram';
import { db } from '$lib/server/db';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

// POST: add an existing model object to a diagram at specific coordinates.
export const POST: RequestHandler = async ({ request, locals, params }) => {
	try {
		const user = requireUser(locals);
		const body = await request.json();
		const { objectId, x, y } = body as { objectId: string; x: number; y: number };

		if (!objectId || typeof x !== 'number' || typeof y !== 'number') {
			return json({ error: 'objectId, x, y are required' }, { status: 400 });
		}

		// Verify the diagram exists and user has access.
		const diagram = await db.diagram.findUnique({
			where: { id: params.diagramId },
			select: { projectId: true }
		});
		if (!diagram) return json({ error: 'Diagram not found' }, { status: 404 });

		// Verify the object exists and belongs to the same project.
		const object = await db.modelObject.findFirst({
			where: { id: objectId, projectId: diagram.projectId },
			select: { id: true }
		});
		if (!object) return json({ error: 'Object not found' }, { status: 404 });

		const node = await addNodeToDiagram(params.diagramId, objectId, x, y);

		await db.activity.create({
			data: {
				projectId: diagram.projectId,
				userId: user.id,
				type: 'UPDATED',
				entityType: 'diagram',
				entityId: params.diagramId,
				metadata: { action: 'add-node', objectId }
			}
		});

		return json({ node });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/diagrams/${params.diagramId}/nodes` });
	}
};
