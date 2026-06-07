import { json } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import type { RequestHandler } from './$types';

const startedAt = new Date().toISOString();

// GET /api/health — lightweight liveness probe.
export const GET: RequestHandler = async () => {
	let dbStatus: 'ok' | 'error' = 'ok';

	try {
		await db.$queryRaw`SELECT 1`;
	} catch {
		dbStatus = 'error';
	}

	return json({
		status: dbStatus === 'ok' ? 'ok' : 'degraded',
		uptime: process.uptime(),
		startedAt,
		db: dbStatus
	}, {
		status: dbStatus === 'ok' ? 200 : 503
	});
};
