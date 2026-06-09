import { db } from '$lib/server/db';

/**
 * Version management: snapshot and restore the entire project model.
 */

export async function listVersions(projectId: string) {
	return db.version.findMany({
		where: { projectId },
		include: { createdBy: { select: { id: true, name: true, email: true } } },
		orderBy: { createdAt: 'desc' }
	});
}

export async function createVersion(projectId: string, name: string, description: string | null, createdById: string) {
	// Snapshot: all objects + connections + diagrams + flows + tags.
	const [objects, connections, diagrams, flows, tagGroups] = await Promise.all([
		db.modelObject.findMany({ where: { projectId } }),
		db.connection.findMany({ where: { projectId } }),
		db.diagram.findMany({
			where: { projectId },
			include: {
				nodes: true,
				edges: true
			}
		}),
		db.flow.findMany({
			where: { projectId },
			include: { steps: true }
		}),
		db.tagGroup.findMany({
			where: { projectId },
			include: { tags: true }
		})
	]);

	const snapshot = {
		version: 1,
		createdAt: new Date().toISOString(),
		objects,
		connections,
		diagrams,
		flows,
		tagGroups
	};

	return db.version.create({
		data: {
			projectId,
			name,
			description,
			snapshot,
			createdById
		}
	});
}

export async function deleteVersion(projectId: string, versionId: string) {
	await db.version.deleteMany({ where: { id: versionId, projectId } });
}

export async function getVersion(projectId: string, versionId: string) {
	return db.version.findFirst({
		where: { id: versionId, projectId },
		include: { createdBy: { select: { id: true, name: true, email: true } } }
	});
}

/**
 * Restore a version: replace current model with the snapshot.
 * This is destructive - current state is lost unless a new version is created first.
 */
export async function restoreVersion(projectId: string, versionId: string) {
	const version = await getVersion(projectId, versionId);
	if (!version) throw new Error('Version not found');

	const snapshot = version.snapshot as any;
	if (!snapshot?.objects) throw new Error('Invalid snapshot');

	// Delete current state in a transaction.
	await db.$transaction(async (tx) => {
		// Delete in order to respect foreign keys.
		await tx.flowStep.deleteMany({ where: { flow: { projectId } } });
		await tx.flow.deleteMany({ where: { projectId } });
		await tx.diagramEdge.deleteMany({ where: { diagram: { projectId } } });
		await tx.diagramNode.deleteMany({ where: { diagram: { projectId } } });
		await tx.diagram.deleteMany({ where: { projectId } });
		await tx.objectTag.deleteMany({ where: { object: { projectId } } });
		await tx.objectTechnology.deleteMany({ where: { object: { projectId } } });
		await tx.objectLink.deleteMany({ where: { object: { projectId } } });
		await tx.connection.deleteMany({ where: { projectId } });
		await tx.modelObject.deleteMany({ where: { projectId } });

		// Restore objects.
		for (const obj of snapshot.objects) {
			await tx.modelObject.create({
				data: {
					id: obj.id,
					projectId,
					domainId: obj.domainId,
					parentId: obj.parentId,
					type: obj.type,
					name: obj.name,
					displayDescription: obj.displayDescription,
					detailedDescription: obj.detailedDescription,
					iconUrl: obj.iconUrl,
					status: obj.status,
					isExternal: obj.isExternal,
					ownerTeamId: obj.ownerTeamId,
					ownerUserId: obj.ownerUserId,
					metadata: obj.metadata ?? undefined
				}
			});
		}

		// Restore connections.
		for (const conn of snapshot.connections ?? []) {
			await tx.connection.create({
				data: {
					id: conn.id,
					projectId,
					sourceId: conn.sourceId,
					targetId: conn.targetId,
					label: conn.label,
					description: conn.description,
					direction: conn.direction,
					lineStyle: conn.lineStyle,
					technology: conn.technology,
					viaObjectId: conn.viaObjectId,
					metadata: conn.metadata ?? undefined
				}
			});
		}

		// Restore diagrams + nodes + edges.
		for (const diag of snapshot.diagrams ?? []) {
			await tx.diagram.create({
				data: {
					id: diag.id,
					projectId,
					parentObjectId: diag.parentObjectId,
					name: diag.name,
					description: diag.description,
					level: diag.level,
					viewport: diag.viewport ?? undefined
				}
			});
			for (const node of diag.nodes ?? []) {
				await tx.diagramNode.create({
					data: { id: node.id, diagramId: diag.id, objectId: node.objectId, x: node.x, y: node.y, width: node.width, height: node.height }
				});
			}
			for (const edge of diag.edges ?? []) {
				await tx.diagramEdge.create({
					data: { id: edge.id, diagramId: diag.id, connectionId: edge.connectionId, isImplied: edge.isImplied ?? false }
				});
			}
		}

		// Restore flows + steps.
		for (const flow of snapshot.flows ?? []) {
			await tx.flow.create({
				data: {
					id: flow.id,
					projectId,
					diagramId: flow.diagramId,
					name: flow.name,
					description: flow.description,
					order: flow.order
				}
			});
			for (const step of flow.steps ?? []) {
				await tx.flowStep.create({
					data: {
						id: step.id,
						flowId: flow.id,
						type: step.type,
						order: step.order,
						label: step.label,
						description: step.description,
						sourceObjectId: step.sourceObjectId,
						targetObjectId: step.targetObjectId,
						connectionId: step.connectionId,
						pathName: step.pathName
					}
				});
			}
		}
	});
}
