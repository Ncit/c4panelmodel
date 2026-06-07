import { db } from '$lib/server/db';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ parent }) => {
	const { currentWorkspaceId } = await parent();
	if (!currentWorkspaceId) return { activity: [] };
	const activity = await db.activity.findMany({
		where: { project: { workspaceId: currentWorkspaceId } },
		include: { user: { select: { name: true, email: true } }, project: { select: { name: true } } },
		orderBy: { createdAt: 'desc' },
		take: 100
	});
	return {
		activity: activity.map((a) => ({
			id: a.id,
			type: a.type,
			entityType: a.entityType,
			user: a.user.name ?? a.user.email,
			project: a.project.name,
			createdAt: a.createdAt,
			metadata: a.metadata as Record<string, unknown> | null
		}))
	};
};
