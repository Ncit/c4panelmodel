import { db } from '$lib/server/db';

/**
 * Architecture Decision Records (ADRs).
 */

export async function listDecisions(projectId: string) {
	return db.decisionRecord.findMany({
		where: { projectId },
		orderBy: { createdAt: 'desc' }
	});
}

export async function createDecision(projectId: string, input: {
	title: string;
	status?: string;
	context?: string;
	decision?: string;
	consequences?: string;
	objectIds?: string[];
}) {
	return db.decisionRecord.create({
		data: {
			projectId,
			title: input.title,
			status: input.status ?? 'proposed',
			context: input.context ?? '',
			decision: input.decision ?? '',
			consequences: input.consequences ?? '',
			objectIds: input.objectIds ?? []
		}
	});
}

export async function updateDecision(projectId: string, decisionId: string, patch: Record<string, unknown>) {
	return db.decisionRecord.updateMany({
		where: { id: decisionId, projectId },
		data: patch
	});
}

export async function deleteDecision(projectId: string, decisionId: string) {
	await db.decisionRecord.deleteMany({ where: { id: decisionId, projectId } });
}
