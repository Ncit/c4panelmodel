import { json } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import type { RequestHandler } from './$types';

// GET /api/health/ready — deep readiness probe for load balancers / k8s.
export const GET: RequestHandler = async () => {
	const checks: Record<string, 'ok' | 'error'> = {};

	// Database connectivity.
	try {
		await db.$queryRaw`SELECT 1`;
		checks.db = 'ok';
	} catch {
		checks.db = 'error';
	}

	const allOk = Object.values(checks).every((v) => v === 'ok');

	return json(
		{ ready: allOk, checks },
		{ status: allOk ? 200 : 503 }
	);
};
