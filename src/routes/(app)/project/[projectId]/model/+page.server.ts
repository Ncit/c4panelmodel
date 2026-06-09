import { getProjectModel } from '$lib/server/services/model';
import { db } from '$lib/server/db';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const { objects, connections } = await getProjectModel(params.projectId);

	// Get diagrams that reference each object (for click-to-navigate).
	const nodes = await db.diagramNode.findMany({
		where: { objectId: { in: objects.map((o) => o.id) } },
		select: { objectId: true, diagramId: true }
	});
	const objectDiagramMap = new Map<string, string>();
	for (const n of nodes) {
		if (!objectDiagramMap.has(n.objectId)) objectDiagramMap.set(n.objectId, n.diagramId);
	}

	return {
		objects: objects.map((o) => ({
			id: o.id,
			name: o.name,
			type: o.type,
			status: o.status,
			isExternal: o.isExternal,
			parentId: o.parentId,
			displayDescription: o.displayDescription,
			technologies: o.technologies.map((t) => t.technology.name),
			tags: o.tags.map((t) => ({ name: t.tag.name, color: t.tag.color })),
			diagramId: objectDiagramMap.get(o.id) ?? null
		})),
		connections: connections.map((c) => ({
			id: c.id,
			sourceId: c.sourceId,
			targetId: c.targetId,
			label: c.label,
			technology: c.technology,
			direction: c.direction,
			lineStyle: c.lineStyle
		})),
		connectionCount: connections.length
	};
};
