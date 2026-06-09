import { json } from '@sveltejs/kit';
import { requireUser, requireProjectAccess } from '$lib/server/guards';
import { listFlows, createFlow, deleteFlow, getFlowForEditor } from '$lib/server/services/flow';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

// GET: list all flows for the project.
export const GET: RequestHandler = async ({ locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'VIEWER');
		const flows = await listFlows(params.projectId);
		return json({ flows });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/projects/${params.projectId}/flows` });
	}
};

// POST: create a new flow, or get flow details, or delete.
export const POST: RequestHandler = async ({ request, locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'EDITOR');

		const body = await request.json();
		const { action } = body as { action: string };

		if (action === 'create') {
			const { name, diagramId } = body as { name: string; diagramId?: string };
			const flow = await createFlow(params.projectId, name || 'Untitled Flow', diagramId);
			return json({ flow });
		}

		if (action === 'delete') {
			const { flowId } = body as { flowId: string };
			await deleteFlow(params.projectId, flowId);
			return json({ ok: true });
		}

		if (action === 'get') {
			const { flowId } = body as { flowId: string };
			const data = await getFlowForEditor(params.projectId, flowId);
			return json(data ?? { error: 'Flow not found' });
		}

		return json({ error: 'Unknown action' }, { status: 400 });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/projects/${params.projectId}/flows` });
	}
};
