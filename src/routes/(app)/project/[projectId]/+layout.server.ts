import { requireProjectAccess } from '$lib/server/guards';
import { db } from '$lib/server/db';
import { listProjects } from '$lib/server/services/project';
import { canEdit } from '$lib/server/guards';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, params }) => {
	const user = locals.user!;
	const { project, member } = await requireProjectAccess(user.id, params.projectId);

	// Sibling projects for the project switcher.
	const projects = await listProjects(project.workspaceId);

	// Diagrams list for the side panel.
	const diagrams = await db.diagram.findMany({
		where: { projectId: project.id },
		select: { id: true, name: true, level: true, parentObjectId: true },
		orderBy: [{ level: 'asc' }, { createdAt: 'asc' }]
	});

	return {
		project: {
			id: project.id,
			name: project.name,
			description: project.description,
			workspaceId: project.workspaceId
		},
		role: member.role,
		canEdit: canEdit(member.role),
		projectsList: projects.map((p) => ({ id: p.id, name: p.name })),
		diagrams
	};
};
