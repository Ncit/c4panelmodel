import { error } from '@sveltejs/kit';
import { db } from './db';
import type { Role } from './db';

export interface SessionUser {
	id: string;
	email: string;
	name: string | null;
}

const ROLE_RANK: Record<Role, number> = {
	VIEWER: 0,
	EDITOR: 1,
	ADMIN: 2,
	OWNER: 3
};

export function requireUser(locals: App.Locals) {
	if (!locals.user) error(401, 'Not authenticated');
	return locals.user;
}

/** Throws 403 unless the user is a member of the workspace with at least `min` role. */
export async function requireWorkspaceRole(
	userId: string,
	workspaceId: string,
	min: Role = 'VIEWER'
) {
	const member = await db.workspaceMember.findUnique({
		where: { workspaceId_userId: { workspaceId, userId } }
	});
	if (!member) error(403, 'You do not have access to this workspace');
	if (ROLE_RANK[member.role] < ROLE_RANK[min]) error(403, `Requires ${min} role`);
	return member;
}

/** Resolve a project, verify the user can access its workspace, return both. */
export async function requireProjectAccess(userId: string, projectId: string, min: Role = 'VIEWER') {
	const project = await db.project.findUnique({ where: { id: projectId } });
	if (!project) error(404, 'Project not found');
	const member = await requireWorkspaceRole(userId, project.workspaceId, min);
	return { project, member };
}

export function canEdit(role: Role): boolean {
	return ROLE_RANK[role] >= ROLE_RANK.EDITOR;
}
