import { requireWorkspaceRole } from '$lib/server/guards';
import { db } from '$lib/server/db';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals, params }) => {
	const user = locals.user!;
	const member = await requireWorkspaceRole(user.id, params.workspaceId);
	const workspace = await db.workspace.findUnique({ where: { id: params.workspaceId } });
	return {
		workspace: {
			id: workspace!.id,
			name: workspace!.name,
			slug: workspace!.slug,
			description: workspace!.description,
			plan: workspace!.plan
		},
		role: member.role
	};
};
