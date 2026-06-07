import { fail } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { getWorkspaceMembers } from '$lib/server/services/workspace';
import { requireWorkspaceRole } from '$lib/server/guards';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const members = await getWorkspaceMembers(params.workspaceId);
	return { members };
};

export const actions: Actions = {
	invite: async ({ request, locals, params }) => {
		const user = locals.user!;
		await requireWorkspaceRole(user.id, params.workspaceId, 'ADMIN');
		const form = await request.formData();
		const email = ((form.get('email') as string) ?? '').trim().toLowerCase();
		const role = (form.get('role') as string) || 'EDITOR';
		if (!email) return fail(400, { error: 'Email required.' });

		// If the user already exists, add them directly; otherwise create a shell user.
		let target = await db.user.findUnique({ where: { email } });
		if (!target) {
			target = await db.user.create({ data: { email } });
		}
		const existing = await db.workspaceMember.findUnique({
			where: { workspaceId_userId: { workspaceId: params.workspaceId, userId: target.id } }
		});
		if (existing) return fail(400, { error: 'Already a member.' });

		await db.workspaceMember.create({
			data: { workspaceId: params.workspaceId, userId: target.id, role: role as any }
		});
		await db.notification.create({
			data: {
				userId: target.id,
				type: 'invite',
				title: 'You were added to a workspace',
				link: '/dashboard'
			}
		});
		return { ok: true };
	},

	changeRole: async ({ request, locals, params }) => {
		const user = locals.user!;
		await requireWorkspaceRole(user.id, params.workspaceId, 'ADMIN');
		const form = await request.formData();
		const memberId = form.get('memberId') as string;
		const role = form.get('role') as string;
		await db.workspaceMember.update({ where: { id: memberId }, data: { role: role as any } });
		return { ok: true };
	},

	remove: async ({ request, locals, params }) => {
		const user = locals.user!;
		await requireWorkspaceRole(user.id, params.workspaceId, 'ADMIN');
		const form = await request.formData();
		const memberId = form.get('memberId') as string;
		await db.workspaceMember.delete({ where: { id: memberId } });
		return { ok: true };
	}
};
