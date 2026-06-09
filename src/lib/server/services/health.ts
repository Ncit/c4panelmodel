import { db } from '$lib/server/db';

/**
 * Health checks: detect issues in the architecture model.
 */

export interface HealthIssue {
	type: 'missing_description' | 'orphaned_object' | 'no_connections' | 'outdated_diagram' | 'no_status';
	severity: 'warning' | 'info';
	objectId?: string;
	objectName?: string;
	message: string;
}

export interface HealthScore {
	score: number; // 0-100
	totalObjects: number;
	totalConnections: number;
	issues: HealthIssue[];
}

export async function checkHealth(projectId: string): Promise<HealthScore> {
	const [objects, connections, diagrams] = await Promise.all([
		db.modelObject.findMany({
			where: { projectId },
			include: {
				tags: { select: { id: true } },
				outgoingConnections: { select: { id: true } },
				incomingConnections: { select: { id: true } }
			}
		}),
		db.connection.findMany({ where: { projectId }, select: { id: true } }),
		db.diagram.findMany({ where: { projectId }, select: { id: true, updatedAt: true } })
	]);

	const issues: HealthIssue[] = [];

	for (const obj of objects) {
		if (!obj.displayDescription && !obj.detailedDescription) {
			issues.push({
				type: 'missing_description',
				severity: 'warning',
				objectId: obj.id,
				objectName: obj.name,
				message: `${obj.type} "${obj.name}" has no description`
			});
		}

		if (obj.outgoingConnections.length === 0 && obj.incomingConnections.length === 0) {
			issues.push({
				type: 'no_connections',
				severity: 'info',
				objectId: obj.id,
				objectName: obj.name,
				message: `${obj.type} "${obj.name}" has no connections`
			});
		}
	}

	// Check for outdated diagrams (not updated in 30+ days).
	const thirtyDaysAgo = new Date(Date.now() - 30 * 86400000);
	for (const diag of diagrams) {
		if (diag.updatedAt < thirtyDaysAgo) {
			issues.push({
				type: 'outdated_diagram',
				severity: 'info',
				message: `Diagram "${diag.id}" not updated in 30+ days`
			});
		}
	}

	// Calculate score.
	const maxPenalty = objects.length * 2; // 2 possible issues per object.
	const penalty = issues.filter((i) => i.severity === 'warning').length;
	const score = maxPenalty > 0 ? Math.max(0, Math.round(100 - (penalty / maxPenalty) * 100)) : 100;

	return {
		score,
		totalObjects: objects.length,
		totalConnections: connections.length,
		issues
	};
}
