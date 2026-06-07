import { db } from '../db';
import { slugify } from '$lib/utils/validation';

export async function createWorkspace(userId: string, name: string, description?: string) {
	// Ensure a unique slug.
	const base = slugify(name);
	let slug = base;
	let n = 1;
	while (await db.workspace.findUnique({ where: { slug } })) {
		slug = `${base}-${n++}`;
	}

	const workspace = await db.workspace.create({
		data: {
			name,
			slug,
			description: description || null,
			members: { create: { userId, role: 'OWNER' } }
		}
	});
	return workspace;
}

export async function listUserWorkspaces(userId: string) {
	const memberships = await db.workspaceMember.findMany({
		where: { userId },
		include: {
			workspace: {
				include: { _count: { select: { projects: true, members: true } } }
			}
		},
		orderBy: { joinedAt: 'asc' }
	});
	return memberships.map((m) => ({
		id: m.workspace.id,
		name: m.workspace.name,
		slug: m.workspace.slug,
		description: m.workspace.description,
		role: m.role,
		projectCount: m.workspace._count.projects,
		memberCount: m.workspace._count.members
	}));
}

export async function getWorkspaceMembers(workspaceId: string) {
	const members = await db.workspaceMember.findMany({
		where: { workspaceId },
		include: { user: true },
		orderBy: { joinedAt: 'asc' }
	});
	return members.map((m) => ({
		id: m.id,
		role: m.role,
		joinedAt: m.joinedAt,
		user: { id: m.user.id, name: m.user.name, email: m.user.email, avatarUrl: m.user.avatarUrl }
	}));
}
