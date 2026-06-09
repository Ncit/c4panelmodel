import { json } from '@sveltejs/kit';
import { requireUser, requireProjectAccess } from '$lib/server/guards';
import { addStep, deleteStep, moveStep } from '$lib/server/services/flow';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

// POST: add, delete, or move a flow step.
export const POST: RequestHandler = async ({ request, locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'EDITOR');

		const body = await request.json();
		const { action } = body as { action: string };

		if (action === 'add') {
			const step = await addStep(params.projectId, {
				flowId: params.flowId,
				type: body.type || 'MESSAGE',
				label: body.label ?? null,
				description: body.description ?? null,
				sourceObjectId: body.sourceObjectId ?? null,
				targetObjectId: body.targetObjectId ?? null,
				connectionId: body.connectionId ?? null
			});
			return json({ step });
		}

		if (action === 'delete') {
			const { stepId } = body as { stepId: string };
			await deleteStep(params.projectId, params.flowId, stepId);
			return json({ ok: true });
		}

		if (action === 'move') {
			const { stepId, direction } = body as { stepId: string; direction: 'up' | 'down' };
			await moveStep(params.projectId, params.flowId, stepId, direction);
			return json({ ok: true });
		}

		if (action === 'update') {
			const { stepId, ...updates } = body as { stepId: string;[key: string]: unknown };
			// Update step fields directly.
			const { db } = await import('$lib/server/db');
			const data: Record<string, unknown> = {};
			if (updates.label !== undefined) data.label = updates.label;
			if (updates.description !== undefined) data.description = updates.description;
			if (updates.type !== undefined) data.type = updates.type;
			if (updates.sourceObjectId !== undefined) data.sourceObjectId = updates.sourceObjectId;
			if (updates.targetObjectId !== undefined) data.targetObjectId = updates.targetObjectId;
			if (updates.connectionId !== undefined) data.connectionId = updates.connectionId;
			if (updates.pathName !== undefined) data.pathName = updates.pathName;
			const step = await db.flowStep.update({ where: { id: stepId }, data });
			return json({ step });
		}

		return json({ error: 'Unknown action' }, { status: 400 });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/projects/${params.projectId}/flows/${params.flowId}/steps` });
	}
};
