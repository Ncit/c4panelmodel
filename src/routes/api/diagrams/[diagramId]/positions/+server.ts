import { json } from '@sveltejs/kit';
import { requireUser } from '$lib/server/guards';
import { requireProjectAccess } from '$lib/server/guards';
import { saveNodePositions, saveViewport } from '$lib/server/services/diagram';
import { db } from '$lib/server/db';
import { SavePositionsSchema } from '$lib/server/schemas';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

// POST: persist node positions (and optionally viewport) for a diagram.
export const POST: RequestHandler = async ({ request, locals, params }) => {
	try {
		const user = requireUser(locals);
		const diagram = await db.diagram.findUnique({ where: { id: params.diagramId }, select: { projectId: true } });
		if (!diagram) return json({ ok: false }, { status: 404 });
		await requireProjectAccess(user.id, diagram.projectId, 'EDITOR');

		const body = SavePositionsSchema.parse(await request.json());
		if (body.positions.length > 0) {
			await saveNodePositions(params.diagramId, body.positions);
		}
		if (body.viewport) {
			await saveViewport(params.diagramId, body.viewport);
		}
		return json({ ok: true });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/diagrams/${params.diagramId}/positions` });
	}
};
