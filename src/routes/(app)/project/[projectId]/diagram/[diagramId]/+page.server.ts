import { error } from '@sveltejs/kit';
import { getDiagramForEditor, getBreadcrumb } from '$lib/server/services/diagram';
import { db } from '$lib/server/db';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const diagram = await getDiagramForEditor(params.diagramId);
	if (!diagram || diagram.projectId !== params.projectId) error(404, 'Diagram not found');

	const breadcrumb = await getBreadcrumb(params.diagramId);

	// Full model tree for the side panel (lightweight).
	const allObjects = await db.modelObject.findMany({
		where: { projectId: params.projectId },
		select: { id: true, name: true, type: true, parentId: true, status: true, isExternal: true },
		orderBy: { name: 'asc' }
	});

	// Flows for the side panel.
	const flows = await db.flow.findMany({
		where: { projectId: params.projectId },
		select: { id: true, name: true },
		orderBy: { order: 'asc' }
	});

	const nodes = diagram.nodes.map((n) => ({
		id: n.objectId,
		x: n.x,
		y: n.y,
		width: n.width,
		height: n.height,
		collapsed: n.collapsed,
		object: {
			id: n.object.id,
			name: n.object.name,
			type: n.object.type,
			status: n.object.status,
			isExternal: n.object.isExternal,
			displayDescription: n.object.displayDescription,
			technologies: n.object.technologies.map((t) => t.technology.name),
			tagColors: n.object.tags.map((t) => t.tag.color)
		}
	}));

	const edges = diagram.edges.map((e) => ({
		id: e.connectionId,
		source: e.connection.sourceId,
		target: e.connection.targetId,
		label: e.connection.label,
		technology: e.connection.technology,
		direction: e.connection.direction,
		lineStyle: e.connection.lineStyle
	}));

	return {
		diagram: {
			id: diagram.id,
			name: diagram.name,
			level: diagram.level,
			viewport: diagram.viewport as { x: number; y: number; zoom: number } | null,
			parentObjectId: diagram.parentObjectId
		},
		nodes,
		edges,
		breadcrumb,
		allObjects,
		flows
	};
};
