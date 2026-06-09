import { json } from '@sveltejs/kit';
import { generateDescription, generateObjectSummary, analyzeRelationships } from '$lib/server/services/ai';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

// POST /api/projects/[projectId]/ai
// Body: { action: 'describe' | 'summary' | 'analyze', objectId?, objectIds?, question? }
export const POST: RequestHandler = async ({ request, params }) => {
	try {
		const body = await request.json();
		const { action, objectId, objectIds, question } = body as {
			action: string;
			objectId?: string;
			objectIds?: string[];
			question?: string;
		};

		if (!action) {
			return json({ error: 'Missing action' }, { status: 400 });
		}

		let result: string;

		switch (action) {
			case 'describe':
				if (!objectId) return json({ error: 'objectId required' }, { status: 400 });
				result = await generateDescription(objectId, params.projectId);
				break;
			case 'summary':
				if (!objectId) return json({ error: 'objectId required' }, { status: 400 });
				result = await generateObjectSummary(objectId, params.projectId);
				break;
			case 'analyze':
				if (!objectIds?.length) return json({ error: 'objectIds required' }, { status: 400 });
				result = await analyzeRelationships(objectIds, params.projectId, question);
				break;
			default:
				return json({ error: `Unknown action: ${action}` }, { status: 400 });
		}

		return json({ data: { result } });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/projects/${params.projectId}/ai` });
	}
};
