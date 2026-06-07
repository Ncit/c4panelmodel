import { listProjects } from '$lib/server/services/project';
import { db } from '$lib/server/db';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent, locals }) => {
	const { currentWorkspaceId } = await parent();
	if (!currentWorkspaceId) {
		return { projects: [], recentActivity: [], currentWorkspaceId: null };
	}

	const [projects, activity] = await Promise.all([
		listProjects(currentWorkspaceId),
		db.activity.findMany({
			where: { project: { workspaceId: currentWorkspaceId } },
			include: { user: { select: { name: true, email: true } } },
			orderBy: { createdAt: 'desc' },
			take: 8
		})
	]);

	return {
		projects: projects.slice(0, 6),
		recentActivity: activity.map((a) => ({
			id: a.id,
			type: a.type,
			entityType: a.entityType,
			user: a.user.name ?? a.user.email,
			createdAt: a.createdAt,
			metadata: a.metadata as Record<string, unknown> | null
		})),
		currentWorkspaceId
	};
};
