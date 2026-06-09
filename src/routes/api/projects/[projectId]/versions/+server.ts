import { json } from '@sveltejs/kit';
import { requireUser, requireProjectAccess } from '$lib/server/guards';
import { listVersions, createVersion, deleteVersion, restoreVersion } from '$lib/server/services/version';
import { handleApiError } from '$lib/server/errors';
import type { RequestHandler } from './$types';

// GET: list all versions.
export const GET: RequestHandler = async ({ locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'VIEWER');
		const versions = await listVersions(params.projectId);
		return json({ versions });
	} catch (err) {
		return handleApiError(err, { method: 'GET', path: `/api/projects/${params.projectId}/versions` });
	}
};

// POST: create, restore, or delete a version.
export const POST: RequestHandler = async ({ request, locals, params }) => {
	try {
		const user = requireUser(locals);
		await requireProjectAccess(user.id, params.projectId, 'EDITOR');

		const body = await request.json();
		const { action } = body as { action: string };

		if (action === 'create') {
			const { name, description } = body as { name: string; description?: string };
			const version = await createVersion(params.projectId, name || 'Snapshot', description ?? null, user.id);
			return json({ version });
		}

		if (action === 'restore') {
			const { versionId } = body as { versionId: string };
			await restoreVersion(params.projectId, versionId);
			return json({ ok: true });
		}

		if (action === 'delete') {
			const { versionId } = body as { versionId: string };
			await deleteVersion(params.projectId, versionId);
			return json({ ok: true });
		}

		return json({ error: 'Unknown action' }, { status: 400 });
	} catch (err) {
		return handleApiError(err, { method: 'POST', path: `/api/projects/${params.projectId}/versions` });
	}
};
