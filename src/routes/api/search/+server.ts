import { json } from '@sveltejs/kit';
import { requireUser } from '$lib/server/guards';
import { db } from '$lib/server/db';
import type { RequestHandler } from './$types';

// GET /api/search?q=...  — global quick-search across projects, model objects and diagrams
// the current user can access. Powers the Ctrl+K command palette.
export const GET: RequestHandler = async ({ url, locals }) => {
	const user = requireUser(locals);
	const q = (url.searchParams.get('q') ?? '').trim();
	if (q.length < 1) return json({ projects: [], objects: [], diagrams: [] });

	// Workspaces the user belongs to → projects they can see.
	const memberships = await db.workspaceMember.findMany({
		where: { userId: user.id },
		select: { workspaceId: true }
	});
	const workspaceIds = memberships.map((m) => m.workspaceId);
	if (workspaceIds.length === 0) return json({ projects: [], objects: [], diagrams: [] });

	const projects = await db.project.findMany({
		where: {
			workspaceId: { in: workspaceIds },
			archivedAt: null,
			name: { contains: q, mode: 'insensitive' }
		},
		select: { id: true, name: true },
		take: 6
	});

	// Restrict object/diagram search to accessible projects.
	const accessibleProjects = await db.project.findMany({
		where: { workspaceId: { in: workspaceIds } },
		select: { id: true }
	});
	const projectIds = accessibleProjects.map((p) => p.id);

	const objects = await db.modelObject.findMany({
		where: { projectId: { in: projectIds }, name: { contains: q, mode: 'insensitive' } },
		select: { id: true, name: true, type: true, projectId: true },
		take: 8
	});

	const diagrams = await db.diagram.findMany({
		where: { projectId: { in: projectIds }, name: { contains: q, mode: 'insensitive' } },
		select: { id: true, name: true, level: true, projectId: true },
		take: 6
	});

	return json({ projects, objects, diagrams });
};
