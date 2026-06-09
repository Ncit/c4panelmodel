import { db } from '$lib/server/db';

/**
 * Share link management: create, list, revoke, validate share tokens.
 */

export async function listShareLinks(projectId: string) {
	return db.shareLink.findMany({
		where: { projectId },
		orderBy: { createdAt: 'desc' }
	});
}

export async function createShareLink(projectId: string, opts: {
	diagramId?: string | null;
	flowId?: string | null;
	password?: string | null;
	expiresInDays?: number | null;
}) {
	const expiresAt = opts.expiresInDays
		? new Date(Date.now() + opts.expiresInDays * 86400000)
		: null;

	return db.shareLink.create({
		data: {
			projectId,
			diagramId: opts.diagramId ?? null,
			flowId: opts.flowId ?? null,
			password: opts.password ?? null,
			expiresAt
		}
	});
}

export async function revokeShareLink(projectId: string, linkId: string) {
	await db.shareLink.deleteMany({ where: { id: linkId, projectId } });
}

export async function getShareByToken(token: string) {
	const link = await db.shareLink.findUnique({
		where: { token },
		include: {
			project: { select: { id: true, name: true } }
		}
	});

	if (!link) return null;

	// Check expiry.
	if (link.expiresAt && link.expiresAt < new Date()) {
		return { expired: true } as any;
	}

	// Increment access count.
	await db.shareLink.update({
		where: { id: link.id },
		data: { accessCount: { increment: 1 } }
	});

	return link;
}

export async function validateSharePassword(token: string, password: string): Promise<boolean> {
	const link = await db.shareLink.findUnique({ where: { token } });
	if (!link?.password) return true; // No password required.
	return link.password === password;
}
