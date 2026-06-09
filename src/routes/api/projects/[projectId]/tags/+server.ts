import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { requireProjectAccess } from '$lib/server/guards';
import * as tagService from '$lib/server/services/tag';

// GET /api/projects/:projectId/tags — list all tag groups with tags
export const GET: RequestHandler = async ({ params, locals }) => {
	const user = locals.user;
	if (!user) error(401, 'Unauthorized');
	await requireProjectAccess(user.id, params.projectId);
	const groups = await tagService.listTagGroups(params.projectId);
	return json(groups);
};

// POST /api/projects/:projectId/tags — create group or tag
export const POST: RequestHandler = async ({ params, request, locals }) => {
	const user = locals.user;
	if (!user) error(401, 'Unauthorized');
	await requireProjectAccess(user.id, params.projectId);

	const body = await request.json();

	if (body.action === 'createGroup') {
		const group = await tagService.createTagGroup(params.projectId, body.name);
		return json(group, { status: 201 });
	}

	if (body.action === 'createTag') {
		if (!body.groupId) error(400, 'groupId required');
		const tag = await tagService.createTag(body.groupId, body.name, body.color);
		return json(tag, { status: 201 });
	}

	if (body.action === 'assign') {
		if (!body.objectId || !body.tagId) error(400, 'objectId and tagId required');
		await tagService.assignTag(body.objectId, body.tagId);
		return json({ ok: true });
	}

	if (body.action === 'unassign') {
		if (!body.objectId || !body.tagId) error(400, 'objectId and tagId required');
		await tagService.unassignTag(body.objectId, body.tagId);
		return json({ ok: true });
	}

	if (body.action === 'deleteTag') {
		if (!body.tagId) error(400, 'tagId required');
		await tagService.deleteTag(body.tagId);
		return json({ ok: true });
	}

	if (body.action === 'deleteGroup') {
		if (!body.groupId) error(400, 'groupId required');
		await tagService.deleteTagGroup(body.groupId);
		return json({ ok: true });
	}

	error(400, 'Unknown action');
};
