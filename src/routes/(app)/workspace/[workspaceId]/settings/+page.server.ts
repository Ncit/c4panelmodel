import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	if (!locals.user) throw redirect(302, '/login');

	const workspace = await db.workspace.findUniqueOrThrow({
		where: { id: params.workspaceId }
	});

	const workspaces = await db.workspaceMember.findMany({
		where: { userId: locals.user.id },
		select: { workspace: { select: { id: true, name: true, slug: true } } }
	});

	return {
		user: { id: locals.user.id, email: locals.user.email, name: locals.user.name, avatarUrl: locals.user.avatarUrl },
		workspace,
		workspaces: workspaces.map((m) => m.workspace)
	};
};

export const actions: Actions = {
	update: async ({ request, params }) => {
		const formData = await request.formData();
		const name = formData.get('name')?.toString()?.trim();
		const description = formData.get('description')?.toString()?.trim() || null;

		if (!name) return fail(400, { error: 'Name is required' });

		try {
			await db.workspace.update({
				where: { id: params.workspaceId },
				data: { name, description }
			});
			return { success: true };
		} catch {
			return fail(500, { error: 'Failed to update workspace' });
		}
	},

	updateSso: async ({ request, params }) => {
		const formData = await request.formData();
		const ssoProvider = formData.get('ssoProvider')?.toString() || null;
		const ssoDomain = formData.get('ssoDomain')?.toString()?.trim() || null;
		const ssoEntityId = formData.get('ssoEntityId')?.toString()?.trim() || null;
		const ssoCallbackUrl = formData.get('ssoCallbackUrl')?.toString()?.trim() || null;
		const scimEnabled = formData.get('scimEnabled') === 'on';

		try {
			await db.workspace.update({
				where: { id: params.workspaceId },
				data: { ssoProvider, ssoDomain, ssoEntityId, ssoCallbackUrl, scimEnabled }
			});
			return { success: true };
		} catch {
			return fail(500, { error: 'Failed to update SSO settings' });
		}
	},

	createApiKey: async ({ request, params }) => {
		const formData = await request.formData();
		const name = formData.get('name')?.toString()?.trim();
		if (!name) return fail(400, { error: 'Key name is required' });

		try {
			// Generate a random API key
			const rawKey = `c4pm_${crypto.randomUUID().replace(/-/g, '')}`;

			// Hash with SHA-256
			const encoder = new TextEncoder();
			const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(rawKey));
			const keyHash = Array.from(new Uint8Array(hashBuffer)).map((b) => b.toString(16).padStart(2, '0')).join('');

			await db.apiKey.create({
				data: {
					workspaceId: params.workspaceId,
					name,
					keyHash,
					scopes: ['read', 'write']
				}
			});

			return { success: true, apiKey: rawKey };
		} catch {
			return fail(500, { error: 'Failed to create API key' });
		}
	},

	createWebhook: async ({ request, params }) => {
		const formData = await request.formData();
		const url = formData.get('url')?.toString()?.trim();
		const events = formData.get('events')?.toString()?.trim() || 'object.created';

		if (!url) return fail(400, { error: 'URL is required' });

		try {
			await db.webhook.create({
				data: {
					workspaceId: params.workspaceId,
					url,
					events: events.split(',').map((e) => e.trim()).filter(Boolean),
					active: true
				}
			});
			return { success: true };
		} catch {
			return fail(500, { error: 'Failed to create webhook' });
		}
	}
};
