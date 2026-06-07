import { db } from '../db';
import { CHILD_DIAGRAM_LEVEL, type ObjectType } from '$lib/constants/c4';

/** Full diagram payload for the editor: the diagram + its placed nodes (with object data) + edges. */
export async function getDiagramForEditor(diagramId: string) {
	const diagram = await db.diagram.findUnique({
		where: { id: diagramId },
		include: {
			parentObject: { select: { id: true, name: true, type: true, parentId: true } },
			nodes: {
				include: {
					object: {
						include: {
							technologies: { include: { technology: true } },
							tags: { include: { tag: true } }
						}
					}
				}
			},
			edges: { include: { connection: true } }
		}
	});
	return diagram;
}

/** Build the breadcrumb path from a diagram up through parent objects/diagrams. */
export async function getBreadcrumb(diagramId: string) {
	const crumbs: { label: string; diagramId: string | null; level: string }[] = [];
	let current = await db.diagram.findUnique({
		where: { id: diagramId },
		include: { parentObject: true }
	});
	const guard = new Set<string>();
	while (current && !guard.has(current.id)) {
		guard.add(current.id);
		crumbs.unshift({ label: current.name, diagramId: current.id, level: current.level });
		if (!current.parentObjectId) break;
		// Find the diagram that contains the parent object as a node.
		const parentNode = await db.diagramNode.findFirst({
			where: { objectId: current.parentObjectId },
			include: { diagram: { include: { parentObject: true } } }
		});
		current = parentNode?.diagram ?? null;
	}
	return crumbs;
}

/** Find or create the child diagram for drilling into an object. */
export async function getOrCreateChildDiagram(objectId: string) {
	const object = await db.modelObject.findUnique({ where: { id: objectId } });
	if (!object) return null;
	const level = CHILD_DIAGRAM_LEVEL[object.type as ObjectType];
	if (!level) return null; // type has no drill-down

	let child = await db.diagram.findFirst({ where: { parentObjectId: objectId } });
	if (child) return child;

	child = await db.diagram.create({
		data: {
			projectId: object.projectId,
			parentObjectId: objectId,
			name: object.name,
			level
		}
	});

	// Auto-place the object's direct children onto the new diagram in a grid.
	const children = await db.modelObject.findMany({ where: { parentId: objectId } });
	let i = 0;
	for (const c of children) {
		await db.diagramNode.create({
			data: {
				diagramId: child.id,
				objectId: c.id,
				x: 120 + (i % 3) * 280,
				y: 120 + Math.floor(i / 3) * 200
			}
		});
		i++;
	}
	return child;
}

/** Upsert node positions for a diagram (bulk save from the canvas). */
export async function saveNodePositions(
	diagramId: string,
	positions: { objectId: string; x: number; y: number; width?: number; height?: number }[]
) {
	await Promise.all(
		positions.map((p) =>
			db.diagramNode.upsert({
				where: { diagramId_objectId: { diagramId, objectId: p.objectId } },
				update: { x: p.x, y: p.y, width: p.width, height: p.height },
				create: { diagramId, objectId: p.objectId, x: p.x, y: p.y, width: p.width, height: p.height }
			})
		)
	);
}

export async function addNodeToDiagram(diagramId: string, objectId: string, x: number, y: number) {
	return db.diagramNode.upsert({
		where: { diagramId_objectId: { diagramId, objectId } },
		update: { x, y },
		create: { diagramId, objectId, x, y }
	});
}

export async function ensureEdgeForConnection(diagramId: string, connectionId: string) {
	return db.diagramEdge.upsert({
		where: { diagramId_connectionId: { diagramId, connectionId } },
		update: {},
		create: { diagramId, connectionId }
	});
}

export async function saveViewport(diagramId: string, viewport: { x: number; y: number; zoom: number }) {
	await db.diagram.update({ where: { id: diagramId }, data: { viewport } });
}
