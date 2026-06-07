import { db } from '$lib/server/db';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const projectId = params.projectId;
	const [objectCount, connectionCount, diagramCount, flowCount, recent] = await Promise.all([
		db.modelObject.count({ where: { projectId } }),
		db.connection.count({ where: { projectId } }),
		db.diagram.count({ where: { projectId } }),
		db.flow.count({ where: { projectId } }),
		db.diagram.findMany({
			where: { projectId },
			select: { id: true, name: true, level: true, updatedAt: true },
			orderBy: { updatedAt: 'desc' },
			take: 5
		})
	]);

	return {
		stats: { objectCount, connectionCount, diagramCount, flowCount },
		recentDiagrams: recent
	};
};
