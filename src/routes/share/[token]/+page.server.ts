import { getShareByToken } from '$lib/server/services/sharing';
import { getDiagramForEditor } from '$lib/server/services/diagram';
import { error } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const link = await getShareByToken(params.token);
	if (!link) error(404, 'Share link not found');
	if ('expired' in link && link.expired) error(410, 'Share link has expired');

	let diagramId = link.diagramId;
	if (!diagramId) {
		const firstDiagram = await db.diagram.findFirst({
			where: { projectId: link.projectId },
			select: { id: true }
		});
		diagramId = firstDiagram?.id ?? null;
	}

	if (!diagramId) error(404, 'No diagram to share');

	const diagram = await getDiagramForEditor(diagramId);
	if (!diagram) error(404, 'Diagram not found');

	return {
		projectName: link.project.name,
		hasPassword: !!link.password,
		diagram: {
			id: diagram.id,
			name: diagram.name,
			level: diagram.level,
			nodes: diagram.nodes.map((n) => ({
				id: n.objectId,
				x: n.x,
				y: n.y,
				object: {
					id: n.object.id,
					name: n.object.name,
					type: n.object.type,
					status: n.object.status,
					isExternal: n.object.isExternal,
					displayDescription: n.object.displayDescription
				}
			})),
			edges: diagram.edges.map((e) => ({
				id: e.connectionId,
				source: e.connection.sourceId,
				target: e.connection.targetId,
				label: e.connection.label,
				technology: e.connection.technology,
				direction: e.connection.direction,
				lineStyle: e.connection.lineStyle
			}))
		}
	};
};
