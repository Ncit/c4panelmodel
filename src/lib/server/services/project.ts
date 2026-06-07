import { db } from '../db';

export async function createProject(opts: {
	workspaceId: string;
	userId: string;
	name: string;
	description?: string;
	template?: 'blank' | 'sample';
}) {
	const project = await db.project.create({
		data: {
			workspaceId: opts.workspaceId,
			name: opts.name,
			description: opts.description || null
		}
	});

	// Always give a project at least one empty Context diagram to land on.
	const diagram = await db.diagram.create({
		data: { projectId: project.id, name: 'System Context', level: 'CONTEXT' }
	});

	if (opts.template === 'sample') {
		await seedSampleModel(project.id, diagram.id);
	}

	await db.activity.create({
		data: {
			projectId: project.id,
			userId: opts.userId,
			type: 'CREATED',
			entityType: 'project',
			entityId: project.id,
			metadata: { name: project.name }
		}
	});

	return { project, diagram };
}

async function seedSampleModel(projectId: string, diagramId: string) {
	const customer = await db.modelObject.create({
		data: {
			projectId,
			type: 'ACTOR',
			name: 'Customer',
			displayDescription: 'A user of the system.',
			isExternal: true
		}
	});
	const system = await db.modelObject.create({
		data: { projectId, type: 'SYSTEM', name: 'Our System', displayDescription: 'The system being modeled.' }
	});
	const conn = await db.connection.create({
		data: { projectId, sourceId: customer.id, targetId: system.id, label: 'Uses', technology: 'HTTPS' }
	});
	await db.diagramNode.createMany({
		data: [
			{ diagramId, objectId: customer.id, x: 360, y: 60 },
			{ diagramId, objectId: system.id, x: 340, y: 300 }
		]
	});
	await db.diagramEdge.create({ data: { diagramId, connectionId: conn.id } });
}

export async function listProjects(workspaceId: string, includeArchived = false) {
	const projects = await db.project.findMany({
		where: { workspaceId, ...(includeArchived ? {} : { archivedAt: null }) },
		include: {
			_count: { select: { objects: true, diagrams: true, flows: true } },
			diagrams: { select: { id: true }, take: 1, orderBy: { createdAt: 'asc' } }
		},
		orderBy: { updatedAt: 'desc' }
	});
	return projects.map((p) => ({
		id: p.id,
		name: p.name,
		description: p.description,
		updatedAt: p.updatedAt,
		archivedAt: p.archivedAt,
		objectCount: p._count.objects,
		diagramCount: p._count.diagrams,
		flowCount: p._count.flows,
		firstDiagramId: p.diagrams[0]?.id ?? null
	}));
}

export async function getDefaultDiagram(projectId: string) {
	return db.diagram.findFirst({ where: { projectId }, orderBy: { createdAt: 'asc' } });
}
